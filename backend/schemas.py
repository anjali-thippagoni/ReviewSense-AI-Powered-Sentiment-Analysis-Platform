from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None


class UserCreate(BaseModel):
    name: str = Field(..., min_length=2)
    email: EmailStr
    password: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)


class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr

    class Config:
        orm_mode = True


class ReviewCreate(BaseModel):
    text: str
    source: Optional[str] = "web"


class ReviewRecord(BaseModel):
    id: str
    user_id: str
    text: str
    sentiment: str
    confidence: float
    created_at: datetime

    class Config:
        orm_mode = True


class PredictionItem(BaseModel):
    text: str
    sentiment: str
    confidence: float


class PredictionResponse(BaseModel):
    sentiment: str
    confidence: float
    label: str
    keywords: List[str]


class BulkPredictionResponse(BaseModel):
    items: List[PredictionItem]


class AnalyticsResponse(BaseModel):
    positive_count: int
    negative_count: int
    neutral_count: int
    total_reviews: int
    positive_ratio: float
    negative_ratio: float
    neutral_ratio: float
    top_keywords: List[str]
