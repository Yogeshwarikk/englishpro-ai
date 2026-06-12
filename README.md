# EnglishPro AI 🎓
### AI-Powered English Learning & Interview Preparation Platform

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

---

## 📦 Backend Setup (Django)

```bash
cd backend

# 1. Create virtual environment
python -m venv venv

# 2. Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Apply database migrations
python manage.py migrate

# 5. Seed initial data (vocabulary, grammar, quizzes, etc.)
python manage.py seed_data

# 6. Create admin user (optional)
python manage.py createsuperuser

# 7. Start backend server
python manage.py runserver
```

Backend runs at: **http://localhost:8000**
Admin panel: **http://localhost:8000/admin**

---

## 💻 Frontend Setup (React)

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Demo User | demo@englishpro.com | demo123 |
| Admin | admin@englishpro.com | admin123 |

---

## 🗄️ PostgreSQL Setup (Production)

Create a `.env` file in the `backend/` folder:

```env
SECRET_KEY=your-secret-key-here
DEBUG=False
DB_ENGINE=django.db.backends.postgresql
DB_NAME=englishpro_db
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432
```

Then run:
```bash
python manage.py migrate
python manage.py seed_data
```

---

## 📁 Project Structure

```
englishpro-ai/
├── backend/                    # Django REST API
│   ├── englishpro/             # Core Django config
│   │   ├── settings.py
│   │   └── urls.py
│   ├── users/                  # Auth, profiles, badges, notes
│   ├── vocabulary/             # Words, bookmarks, word-of-day
│   ├── grammar/                # Lessons, daily challenge
│   ├── quizzes/                # Quizzes, attempts, scoring
│   ├── interviews/             # Interview questions, practice
│   ├── progress/               # Analytics, weekly/monthly stats
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/                   # React + Vite
    ├── src/
    │   ├── contexts/           # AuthContext (JWT management)
    │   ├── services/           # Axios API calls
    │   ├── components/
    │   │   ├── layout/         # Sidebar, Layout
    │   │   └── ui/             # StatCard, Badges, Spinner
    │   └── pages/
    │       ├── Login.jsx
    │       ├── Register.jsx
    │       ├── Dashboard.jsx
    │       ├── Vocabulary.jsx
    │       ├── Grammar.jsx
    │       ├── Quiz.jsx
    │       ├── Interview.jsx
    │       ├── Progress.jsx
    │       ├── Leaderboard.jsx
    │       ├── Achievements.jsx
    │       └── Profile.jsx
    ├── tailwind.config.js
    └── package.json
```

---

## 🌟 Features

- ✅ JWT Authentication (Login, Register, Token Refresh)
- ✅ Daily Word of the Day
- ✅ Vocabulary with Bookmarks & Mark as Learned
- ✅ Grammar Lessons with XP Rewards
- ✅ Timed Quiz System with Auto-Submit
- ✅ Answer Review with Explanations
- ✅ AI Interview Practice with Feedback Scoring
- ✅ Progress Analytics with Charts
- ✅ Weekly Activity Heatmap
- ✅ Leaderboard with Podium
- ✅ Badge & Achievement System
- ✅ Personal Notes
- ✅ Dark / Light Mode
- ✅ Fully Responsive (Mobile-first)
- ✅ XP & Streak System
- ✅ Admin Dashboard

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register/ | Register user |
| POST | /api/auth/login/ | Login & get tokens |
| GET | /api/auth/profile/ | Get/update profile |
| GET | /api/auth/dashboard/ | Dashboard stats |
| GET | /api/auth/leaderboard/ | Top learners |
| GET | /api/vocabulary/ | List vocabulary |
| GET | /api/vocabulary/word-of-day/ | Today's word |
| POST | /api/vocabulary/{id}/bookmark/ | Toggle bookmark |
| POST | /api/vocabulary/{id}/learned/ | Mark as learned |
| GET | /api/grammar/ | Grammar lessons |
| POST | /api/grammar/{id}/complete/ | Complete lesson |
| GET | /api/quizzes/ | All quizzes |
| POST | /api/quizzes/{id}/submit/ | Submit quiz |
| GET | /api/interviews/ | Interview questions |
| POST | /api/interviews/{id}/practice/ | Submit answer |
| GET | /api/progress/analytics/ | Full analytics |
| GET | /api/progress/weekly/ | Weekly data |

