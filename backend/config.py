from pydantic import BaseSettings


class Settings(BaseSettings):
    SECRET_KEY: str = "reviewSenseSecretKey123"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 120
    MONGO_URI: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "reviewsense"
    MODEL_DIR: str = "./models"
    MODEL_FILE: str = "./models/sentiment_model.joblib"
    VECTORIZER_FILE: str = "./models/tfidf_vectorizer.joblib"

    class Config:
        env_file = ".env"


settings = Settings()
