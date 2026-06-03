# 🎓 ScholarAI — AI-Powered Scholarship Finder

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Flask](https://img.shields.io/badge/Flask-3.0-black?logo=flask)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![scikit-learn](https://img.shields.io/badge/ML-scikit--learn-orange?logo=scikitlearn)
![License](https://img.shields.io/badge/License-MIT-yellow)

> A full-stack AI-powered scholarship finder for Indian students. Uses ML (TF-IDF + cosine similarity) to match students with scholarships based on GPA, income, skills, and state.

**[Live Demo](https://scholarship-finder.vercel.app)** · **[Backend API](https://scholarship-finder-api.onrender.com)**

---

## ✨ Features

- 🤖 **AI Recommendations** — TF-IDF vectorization + cosine similarity matching
- 📄 **Resume Parsing** — Auto-extracts skills, CGPA, and education from PDF
- 💬 **Gemini AI Chatbot** — Real-time scholarship Q&A powered by Google Gemini
- 🔐 **JWT Auth** — Secure registration/login with bcrypt password hashing
- 📊 **Dashboard Charts** — Chart.js analytics for deadlines and categories
- 🗂️ **Application Tracker** — Track all applied scholarships and statuses
- 🔍 **Advanced Filters** — Filter by state, category, amount, and search
- 📱 **Responsive** — Works on mobile and desktop

## 🛠 Tech Stack

| Layer     | Technology                                     |
|-----------|-----------------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend   | Python Flask, JWT, Flask-CORS                 |
| Database  | MongoDB Atlas (pymongo)                       |
| AI/ML     | scikit-learn (TF-IDF), Google Gemini API      |
| Resume    | PyPDF2 (PDF parsing + regex extraction)       |
| Charts    | Chart.js + react-chartjs-2                    |
| Deploy    | Vercel (frontend) + Render (backend)          |

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Python 3.10+
- MongoDB Atlas account (free tier)
- Google Gemini API key (free at [ai.google.dev](https://ai.google.dev))

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/scholarship-finder.git
cd scholarship-finder
```

### 2. Backend setup
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm

# Copy .env.example to .env and fill in your values
cp .env.example .env
```

### 3. Frontend setup
```bash
cd frontend
npm install
```

### 4. Seed the database
```bash
cd backend
python scripts/seed_scholarships.py
```

### 5. Run locally
```bash
# Terminal 1 — Backend
cd backend && source venv/bin/activate && python run.py

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open **http://localhost:5173**

## 📁 Project Structure

```
scholarship-finder/
├── frontend/
│   ├── src/
│   │   ├── components/     # Layout, ScholarshipCard
│   │   ├── context/        # AuthContext (JWT + axios)
│   │   └── pages/          # All 9 pages
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── routes/         # auth, scholarships, resume, recommend, chatbot
│   │   └── ml/             # TF-IDF recommender engine
│   ├── scripts/            # seed_scholarships.py
│   └── requirements.txt
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint                          | Auth | Description               |
|--------|-----------------------------------|------|---------------------------|
| POST   | /api/auth/register                | —    | Create account            |
| POST   | /api/auth/login                   | —    | Login, returns JWT        |
| GET    | /api/auth/profile                 | ✓    | Get current user          |
| PUT    | /api/auth/profile                 | ✓    | Update profile            |
| GET    | /api/scholarships/                | —    | List all (with filters)   |
| GET    | /api/scholarships/:id             | —    | Single scholarship        |
| POST   | /api/scholarships/apply/:id       | ✓    | Apply to scholarship      |
| GET    | /api/recommend/                   | ✓    | AI-matched scholarships   |
| POST   | /api/resume/upload                | ✓    | Upload + parse PDF        |
| GET    | /api/resume/                      | ✓    | Get parsed resume         |
| POST   | /api/chatbot/chat                 | ✓    | AI chatbot message        |
| GET    | /api/applications/                | ✓    | Get all applications      |
| GET    | /api/applications/stats           | ✓    | Application stats         |

## 🤖 ML Model

The recommendation engine uses a two-stage approach:

1. **Rule-based filtering** — Hard eligibility checks (GPA ≥ min, income ≤ max, state match, category match)
2. **TF-IDF cosine similarity** — User skills vector vs scholarship tags + description corpus
3. **Ranking** — Eligible scholarships sorted by similarity score descending

## 🚀 Deployment

### Backend → Render
1. Connect GitHub repo at render.com
2. Root: `backend`, Build: `pip install -r requirements.txt`, Start: `gunicorn run:app`
3. Add all `.env` variables in Render's Environment tab

### Frontend → Vercel
1. Connect GitHub repo at vercel.com
2. Root: `frontend`
3. Add env var: `VITE_API_URL=https://your-app.onrender.com`
4. Update vite.config.js proxy or use `import.meta.env.VITE_API_URL`

## 📄 License

MIT © 2025
