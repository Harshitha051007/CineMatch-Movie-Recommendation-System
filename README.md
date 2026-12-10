# CineMatch – Personalized Movie Recommendation System

CineMatch is a machine learning-based movie recommendation system that suggests movies based on user preferences and movie similarities.

## Features

- Content-Based Filtering
- User-Based Collaborative Filtering
- Item-Based Collaborative Filtering
- K-Nearest Neighbors (KNN)
- Interactive movie discovery and personalized recommendations
- Model performance comparison
- Movie posters and details through TMDB integration

## Tech Stack

**Machine Learning:** Python, Pandas, NumPy, Scikit-learn

**Backend:** FastAPI

**Frontend:** React, Vite, Tailwind CSS

**Dataset:** MovieLens 100K

**External API:** TMDB

## Project Structure

- `backend/` – API, recommendation algorithms and ML services
- `frontend/` – React-based user interface
- `Dataset/` – MovieLens 100K dataset
- `Personalized_Movie_Recommendation_System (2).ipynb` – Jupyter notebook containing the ML project work

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Harshitha051007/CineMatch-Movie-Recommendation-System.git
cd CineMatch-Movie-Recommendation-System
```

### 2. Set up the Python environment

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
```

### 3. Configure environment variables

Create `backend/.env` and add your TMDB API key:

```env
TMDB_API_KEY=your_tmdb_api_key
```

Never commit your actual API key.

### 4. Start the backend

From the project root:

```bash
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Dataset

This project uses the MovieLens 100K dataset for training and evaluating recommendation algorithms.

## Future Improvements

- Improve recommendation quality and coverage
- Enhance cold-start recommendations
- Add more interactive features and user experience improvements

## Author

**Tadikamalla Venkata Harshitha**

[GitHub Repository](https://github.com/Harshitha051007/CineMatch-Movie-Recommendation-System)