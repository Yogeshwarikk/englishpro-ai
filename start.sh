#!/bin/bash
echo "🚀 Starting EnglishPro AI..."

# Start backend
cd backend
source venv/bin/activate 2>/dev/null || true
python manage.py runserver &
BACKEND_PID=$!
echo "✅ Backend running at http://localhost:8000"

# Start frontend
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend running at http://localhost:5173"

echo ""
echo "🎓 EnglishPro AI is ready!"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo "   Admin:    http://localhost:8000/admin"
echo ""
echo "Demo login: demo@englishpro.com / demo123"
echo ""
echo "Press Ctrl+C to stop both servers"

wait $BACKEND_PID $FRONTEND_PID
