@echo off
cd /d "%~dp0"

echo ==========================================
echo   Digital Circular Backend Setup
echo ==========================================

REM Check for Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python is not installed or not in PATH. Please install Python.
    pause
    exit /b
)

REM Create Venv if missing
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
) else (
    echo Virtual environment found.
)

REM Activate Venv
call venv\Scripts\activate

REM Install Deps
echo Installing requirements...
pip install -r requirements.txt

REM Migrations
echo Applying database migrations...
python manage.py migrate

REM Seed Data
echo Seeding initial data (Admin and test circulars)...
python manage.py seed_data

echo.
echo ==========================================
echo   Backend is ready!
echo   Admin User: admin@college.edu / admin123
echo   Server URL: http://127.0.0.1:8000/
echo ==========================================
echo.

python manage.py runserver
pause
