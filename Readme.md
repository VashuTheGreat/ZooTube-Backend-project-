# ZooTube - YouTube + Twitter Hybrid Platform

A full-stack social media platform combining video sharing (YouTube-like) and microblogging (Twitter-like) features, with an intelligent video recommendation system powered by machine learning.

# Thanks to Mr.Hitesh Chaudary Sir (chai aur code) for the guidance and support.
[View youtube playlist](https://www.youtube.com/watch?v=EH3vGeqeIAo&list=PLu71SKxNbfoBGh_8p_NS-ZAh6v7HhYqHW)


> **Note:** The frontend was built using AI (Antigravity). This README focuses on the **backend architecture** and **Python recommendation system** that I developed.

## 🔗 Project Model

[View Data Model](https://app.eraser.io/workspace/YtPqZ1VogxGy1jzIDkzj)

## 🏗️ Architecture Overview

This project consists of three main components:

- **Backend API** (Node.js/Express)
- **Python Recommendation Engine** (FastAPI + ML)
- **Frontend** (React - AI Generated)

---

## 🚀 Backend Features

### Core Functionality

#### 👤 User Management

- User registration and authentication with JWT
- Password encryption using bcrypt
- Profile management with avatar and cover image uploads
- Watch history tracking
- User subscription system

#### 🎥 Video Features

- Video upload with thumbnail support (Cloudinary integration)
- Video metadata management (title, description, duration, views)
- Video publishing/unpublishing controls
- Video search functionality
- View count tracking
- Video pagination

#### 🐦 Tweet Features

- Create, read, update, and delete tweets
- User timeline/feed
- Tweet pagination

#### 💬 Social Interactions

- Comment system for videos
- Like/unlike functionality for videos, comments, and tweets
- Subscription/unsubscription to channels
- User feed based on subscriptions

#### 📋 Playlist Management

- Create and manage playlists
- Add/remove videos from playlists
- Public/private playlist settings

#### 🔍 Search

- Advanced video search by title and description
- Optimized search queries with MongoDB aggregation

### Tech Stack

**Backend:**

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **File Upload:** Multer + Cloudinary
- **Security:** bcrypt for password hashing
- **Validation:** Validator.js

**Key Dependencies:**

```json
{
  "express": "^5.2.1",
  "mongoose": "^9.0.0",
  "jsonwebtoken": "^9.0.2",
  "bcrypt": "^6.0.0",
  "cloudinary": "^2.8.0",
  "multer": "^2.0.2",
  "cookie-parser": "^1.4.7",
  "cors": "^2.8.5",
  "axios": "^1.13.2"
}
```

---

## 🤖 Python Recommendation System

### Overview

The recommendation engine uses **K-Nearest Neighbors (KNN)** algorithm with **TF-IDF vectorization** to suggest relevant videos based on user queries and video metadata.

### Features

- **Content-based filtering** using video titles, descriptions, and tags
- **Natural Language Processing** with NLTK for text preprocessing
- **Real-time recommendations** via FastAPI endpoints
- **Trained on Indian YouTube trending data** (2024-25)

### Tech Stack

- **Framework:** FastAPI
- **ML Algorithm:** K-Nearest Neighbors (KNN)
- **Text Processing:** NLTK, TF-IDF Vectorization
- **Data Processing:** Pandas, NumPy
- **Model Persistence:** Pickle

### How It Works

1. **Data Preprocessing:**
   - Cleans video metadata (titles, descriptions, tags)
   - Removes stopwords and applies stemming
   - Filters meaningless tokens and normalizes text

2. **Feature Extraction:**
   - Converts text data into TF-IDF vectors
   - Captures semantic relationships between videos

3. **Recommendation Generation:**
   - Takes user query as input
   - Applies same preprocessing pipeline
   - Uses KNN to find similar videos
   - Returns video IDs of recommended content

### API Endpoints

```python
GET /predict?query=<search_query>
```

Returns a JSON array of recommended video IDs based on the query.

### Files

- `app.py` - FastAPI application with recommendation endpoint
- `YouTubeVideoRecommender.ipynb` - Jupyter notebook with model training
- `KNN.pkl` - Trained KNN model
- `vectorizer.pkl` - Fitted TF-IDF vectorizer
- `cleaned_data.csv` - Preprocessed training data
- `indian_youtube_trending_2024_25.csv` - Original dataset

---

## 📁 Project Structure

```
Youtube/
├── src/
│   ├── controllers/      # Request handlers
│   │   ├── user.controller.js
│   │   ├── video.controller.js
│   │   ├── tweet.controller.js
│   │   ├── comments.controller.js
│   │   ├── likes.controller.js
│   │   ├── playlist.controller.js
│   │   ├── subscription.controller.js
│   │   └── search.controller.js
│   ├── models/          # MongoDB schemas
│   │   ├── user.model.js
│   │   ├── video.model.js
│   │   ├── tweets.model.js
│   │   ├── comments.model.js
│   │   ├── likes.model.js
│   │   ├── playlists.model.js
│   │   └── subscription.model.js
│   ├── routes/          # API routes
│   ├── middlewares/     # Auth & validation middleware
│   ├── utils/           # Helper functions
│   ├── db/             # Database connection
│   ├── app.js          # Express app setup
│   └── index.js        # Entry point
├── python/             # Recommendation engine
│   ├── app.py
│   ├── YouTubeVideoRecommender.ipynb
│   ├── KNN.pkl
│   ├── vectorizer.pkl
│   └── cleaned_data.csv
├── frontend/           # React frontend (AI generated)
├── public/            # Static assets
└── package.json
```

---

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v14+)
- MongoDB
- Python 3.8+
- Cloudinary account (for media storage)

### Backend Setup

1. **Clone the repository:**

```bash
git clone <repository-url>
cd Youtube
```

2. **Install dependencies:**

```bash
npm install
```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:

```env
PORT=8000
MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
CLOUDINARY_CLOUD_NAME=<your-cloudinary-name>
CLOUDINARY_API_KEY=<your-cloudinary-key>
CLOUDINARY_API_SECRET=<your-cloudinary-secret>
```

4. **Start the server:**

```bash
npm run dev
```

### Python Recommendation Engine Setup

1. **Navigate to python directory:**

```bash
cd python
```

2. **Install Python dependencies:**

```bash
pip install fastapi uvicorn pandas numpy nltk scikit-learn
```

3. **Download NLTK data:**

```python
import nltk
nltk.download('stopwords')
```

4. **Run the FastAPI server:**

```bash
uvicorn app:app --reload
```

The recommendation API will be available at `http://localhost:8000`

---

## 🎯 Key Features Implemented

### Backend Highlights

✅ RESTful API architecture  
✅ JWT-based authentication  
✅ File upload with Cloudinary  
✅ MongoDB aggregation pipelines  
✅ Pagination support  
✅ CORS enabled  
✅ Cookie-based session management

### Recommendation System Highlights

✅ Machine learning-based recommendations  
✅ NLP text preprocessing  
✅ Real-time prediction API  
✅ Scalable architecture  
✅ Trained on real trending data

---

## 📊 Database Models

### User

- Authentication credentials
- Profile information
- Watch history
- Refresh tokens

### Video

- Video metadata
- Cloudinary URLs
- View count & duration
- Published status

### Tweet

- Content
- Owner reference
- Timestamps

### Comment

- Content
- Video/Tweet reference
- Owner reference

### Like

- Polymorphic likes (videos, comments, tweets)
- User reference

### Playlist

- Name & description
- Video collection
- Privacy settings

### Subscription

- Subscriber & channel references

---

## 👨‍💻 Author

**VashuTheGreat**

---

## 📝 License

ISC

---

## 🙏 Acknowledgments

- Frontend built with AI assistance (Antigravity)
- Dataset: Indian YouTube Trending Videos 2024-25
