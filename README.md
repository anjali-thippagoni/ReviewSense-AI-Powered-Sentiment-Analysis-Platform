# ReviewSense

ReviewSense is an AI-powered sentiment analysis platform with a modern full-stack architecture. It supports user authentication, review sentiment prediction, analytics dashboards, CSV bulk review uploads, and history tracking.

## Features

- User signup / login with JWT authentication
- Sentiment prediction for product reviews, comments, and custom text
- NLP preprocessing with text cleaning, tokenization, and feature extraction
- Interactive dashboard metrics for positive, negative, and neutral sentiment trends
- MongoDB storage for user accounts and sentiment history
- Bulk CSV review analysis and report download support

## Tech Stack

- Frontend: React, Tailwind CSS, Framer Motion, Recharts, Vite
- Backend: FastAPI, Motor, scikit-learn, NLTK
- Database: MongoDB Atlas or local MongoDB

## Installation

1. Clone the repository.
2. Install backend dependencies:
   ```bash
   cd backend
   python -m pip install -r requirements.txt
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
4. Create a `.env` file in `backend` or set environment variables:
   ```env
   MONGO_URI=mongodb://localhost:27017
   SECRET_KEY=supersecretkey
   DATABASE_NAME=reviewsense
   ```
5. Train the sentiment model:
   ```bash
   cd backend
   python -m backend.ml.train
   ```
6. Start backend:
   ```bash
   uvicorn backend.app:app --reload --host 0.0.0.0 --port 8000
   ```
7. Start frontend:
   ```bash
   cd frontend
   npm run dev
   ```

## API Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /users/me`
- `POST /sentiment/predict`
- `POST /sentiment/bulk`
- `GET /history`
- `GET /analytics`

## Deployment

- Frontend: Vercel
- Backend: Render / Railway
- Database: MongoDB Atlas
