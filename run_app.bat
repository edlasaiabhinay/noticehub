@echo off
cd /d "%~dp0"
echo Launching Digital Circular Platform...

echo Starting Backend in new window...
start "Backend API" cmd /k "cd backend && run_backend.bat"

echo Starting Frontend in new window...
start "Frontend App" cmd /k "cd uni-memo-hub-main && run_frontend.bat"

echo.
echo ====================================================
echo  App Launch Initiated!
echo  Backend: http://localhost:8000
echo  Frontend: http://localhost:5173 (usually)
echo ====================================================
pause
