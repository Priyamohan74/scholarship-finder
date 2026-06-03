@echo off
echo Starting ScholarAI...
echo.

start "Backend" cmd /k "cd backend && venv\Scripts\activate && python run.py"

timeout /t 3 /noisy >nul

start "Frontend" cmd /k "cd frontend && npm run dev"

timeout /t 5 /noisy >nul

start http://localhost:5173

echo Both servers are starting...
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173