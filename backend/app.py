import os
from fastapi import FastAPI, Depends, HTTPException, status, UploadFile, File, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import List, Optional
import pandas as pd

from .config import settings
from .database import db
from .schemas import (
    Token,
    UserCreate,
    UserLogin,
    UserResponse,
    ReviewCreate,
    ReviewRecord,
    PredictionResponse,
    BulkPredictionResponse,
    PredictionItem,
    AnalyticsResponse,
)
from .auth import create_user, authenticate_user, create_access_token, get_current_user
from .nlp import predict_sentiment, ensure_model, get_top_keywords

app = FastAPI(title="ReviewSense API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup_event():
    ensure_model()


@app.post("/auth/register", response_model=UserResponse)
async def register(user: UserCreate):
    created = await create_user(user.name, user.email, user.password)
    if not created:
        raise HTTPException(status_code=400, detail="Email already registered")
    return {
        "id": str(created["_id"]),
        "name": created["name"],
        "email": created["email"],
    }


@app.post("/auth/login", response_model=Token)
async def login(login_data: UserLogin):
    user = await authenticate_user(login_data.email, login_data.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    access_token = create_access_token(data={"sub": user["email"]})
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/users/me", response_model=UserResponse)
async def read_current_user(current_user=Depends(get_current_user)):
    return {"id": str(current_user["_id"]), "name": current_user["name"], "email": current_user["email"]}


@app.post("/sentiment/predict", response_model=PredictionResponse)
async def sentiment_predict(review: ReviewCreate, current_user=Depends(get_current_user)):
    sentiment, confidence, keywords = predict_sentiment(review.text)
    review_doc = {
        "user_id": str(current_user["_id"]),
        "text": review.text,
        "sentiment": sentiment,
        "confidence": confidence,
        "keywords": keywords,
        "created_at": pd.Timestamp.now().to_pydatetime(),
    }
    await db.reviews.insert_one(review_doc)
    return {
        "sentiment": sentiment,
        "confidence": confidence,
        "label": sentiment.title(),
        "keywords": keywords,
    }


@app.post("/sentiment/bulk", response_model=BulkPredictionResponse)
async def bulk_sentiment(
    file: UploadFile = File(None),
    reviews: Optional[List[str]] = Body(None),
    current_user=Depends(get_current_user),
):
    items = []
    if file:
        content = await file.read()
        df = pd.read_csv(pd.io.common.BytesIO(content))
        texts = df.iloc[:, 0].astype(str).tolist()
    elif reviews:
        texts = reviews
    else:
        raise HTTPException(status_code=400, detail="Provide a CSV file or a list of reviews")

    for text in texts:
        sentiment, confidence, keywords = predict_sentiment(text)
        items.append({"text": text, "sentiment": sentiment, "confidence": confidence})
        await db.reviews.insert_one(
            {
                "user_id": str(current_user["_id"]),
                "text": text,
                "sentiment": sentiment,
                "confidence": confidence,
                "keywords": keywords,
                "created_at": pd.Timestamp.now().to_pydatetime(),
            }
        )
    return {"items": items}


@app.get("/history", response_model=List[ReviewRecord])
async def review_history(query: Optional[str] = None, current_user=Depends(get_current_user)):
    filter_query = {"user_id": str(current_user["_id"])}
    if query:
        filter_query["text"] = {"$regex": query, "$options": "i"}
    cursor = db.reviews.find(filter_query).sort("created_at", -1).limit(100)
    results = []
    async for doc in cursor:
        results.append(
            ReviewRecord(
                id=str(doc["_id"]),
                user_id=doc["user_id"],
                text=doc["text"],
                sentiment=doc["sentiment"],
                confidence=doc["confidence"],
                created_at=doc["created_at"],
            )
        )
    return results


@app.get("/analytics", response_model=AnalyticsResponse)
async def analytics(current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    pipeline = [
        {"$match": {"user_id": user_id}},
        {"$group": {"_id": "$sentiment", "count": {"$sum": 1}}},
    ]
    summary = await db.reviews.aggregate(pipeline).to_list(length=10)
    counts = {"positive": 0, "negative": 0, "neutral": 0}
    for item in summary:
        counts[item["_id"]] = item["count"]
    total = sum(counts.values())
    texts = [doc["text"] for doc in await db.reviews.find({"user_id": user_id}).to_list(length=200)]
    keywords = get_top_keywords(texts)
    return {
        "positive_count": counts["positive"],
        "negative_count": counts["negative"],
        "neutral_count": counts["neutral"],
        "total_reviews": total,
        "positive_ratio": round(counts["positive"] / total, 3) if total else 0.0,
        "negative_ratio": round(counts["negative"] / total, 3) if total else 0.0,
        "neutral_ratio": round(counts["neutral"] / total, 3) if total else 0.0,
        "top_keywords": keywords,
    }
