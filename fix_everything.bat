@echo off
cd /d "%~dp0"

echo ==========================================
echo   REPAIRING DATABASE & LAUNCHING APP
echo ==========================================

cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate

echo.
echo ==========================================
echo   HARD RESET DATABASE...
echo ==========================================
if exist db.sqlite3 del db.sqlite3
REM Delete entire migrations folder content and recreate init
if exist users\migrations (
    rmdir /s /q users\migrations
    mkdir users\migrations
    type nul > users\migrations\__init__.py
)
if exist circulars\migrations (
    rmdir /s /q circulars\migrations
    mkdir circulars\migrations
    type nul > circulars\migrations\__init__.py
)

echo 1. Installing dependencies...
pip install -r requirements.txt

echo 2. Making Fresh Migrations...
python manage.py makemigrations users circulars
python manage.py makemigrations

echo 3. Applying Migrations...
python manage.py migrate

echo 3. Creating Admin & Test Data...
python manage.py seed_data

echo.
echo ==========================================
echo   DATABASE FIXED! LAUNCHING SERVERS...
echo ==========================================
cd ..
start "Backend API" cmd /k "cd backend && call venv\Scripts\activate && python manage.py runserver"
start "Frontend App" cmd /k "cd uni-memo-hub-main && call npm install && call npm run dev"

echo.
echo ==========================================
echo   DONE!
echo   Admin: admin@college.edu / admin123
echo   Student: student@college.edu / password123
echo ==========================================
pause
