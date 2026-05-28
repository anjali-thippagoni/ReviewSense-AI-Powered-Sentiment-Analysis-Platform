import os
import re
import joblib
from typing import List, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pandas as pd

from .config import settings
from .utils import normalize_text, tokenize_and_clean, ensure_nltk_data


def ensure_directories():
    os.makedirs(settings.MODEL_DIR, exist_ok=True)


def build_pipeline():
    ensure_nltk_data()
    ensure_directories()
    return TfidfVectorizer(max_features=6000, ngram_range=(1, 2))


def preprocess_texts(texts: List[str]) -> List[str]:
    return [tokenize_and_clean(normalize_text(text)) for text in texts]


def train_model(dataset_path: str = "../datasets/sample_reviews.csv") -> Tuple[LogisticRegression, TfidfVectorizer, float]:
    df = pd.read_csv(dataset_path)
    df = df.dropna(subset=["text", "label"])
    texts = preprocess_texts(df["text"].astype(str).tolist())
    labels = df["label"].astype(str).tolist()
    vectorizer = build_pipeline()
    X = vectorizer.fit_transform(texts)
    X_train, X_test, y_train, y_test = train_test_split(X, labels, test_size=0.18, random_state=42)
    model = LogisticRegression(max_iter=300)
    model.fit(X_train, y_train)
    accuracy = accuracy_score(y_test, model.predict(X_test))
    joblib.dump(model, settings.MODEL_FILE)
    joblib.dump(vectorizer, settings.VECTORIZER_FILE)
    return model, vectorizer, accuracy


def load_model():
    ensure_nltk_data()
    ensure_directories()
    if os.path.exists(settings.MODEL_FILE) and os.path.exists(settings.VECTORIZER_FILE):
        model = joblib.load(settings.MODEL_FILE)
        vectorizer = joblib.load(settings.VECTORIZER_FILE)
        return model, vectorizer
    return None, None


def ensure_model():
    model, vectorizer = load_model()
    if model is None or vectorizer is None:
        model, vectorizer, _ = train_model()
    return model, vectorizer


def predict_sentiment(text: str) -> Tuple[str, float, List[str]]:
    model, vectorizer = ensure_model()
    cleaned = tokenize_and_clean(normalize_text(text))
    features = vectorizer.transform([cleaned])
    probabilities = model.predict_proba(features)[0].tolist()
    label_index = int(model.predict(features)[0] == "positive") if hasattr(model, "classes_") else 0
    classes = list(model.classes_)
    sentiment = model.predict(features)[0]
    confidence = max(probabilities)
    keywords = [tok for tok in cleaned.split() if len(tok) > 3][:6]
    return sentiment, round(confidence, 3), keywords


def get_top_keywords(texts: List[str], limit: int = 10) -> List[str]:
    corpus = " ".join(preprocess_texts(texts))
    tokens = corpus.split()
    frequency = {}
    for token in tokens:
        if len(token) > 3:
            frequency[token] = frequency.get(token, 0) + 1
    sorted_items = sorted(frequency.items(), key=lambda item: item[1], reverse=True)
    return [word for word, _ in sorted_items[:limit]]
