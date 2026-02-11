@echo off
cd /d "%~dp0"
call venv\Scripts\activate

echo ==========================================
echo   FIXING DATABASE...
echo ==========================================

echo 1. Cleaning old migrations (if specific to postgres)...
REM (Optional, but safer to just run makemigrations)

echo 2. Making Migrations...
python manage.py makemigrations users circulars
python manage.py makemigrations

echo 3. Applying Migrations...
python manage.py migrate

echo 4. Creating Superuser and Test Data...
python manage.py seed_data

echo.
echo ==========================================
echo   DATABASE FIXED!
echo ==========================================
pause
