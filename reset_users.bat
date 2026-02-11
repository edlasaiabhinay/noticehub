@echo off
cd /d "%~dp0"
cd backend
if not exist venv (
    echo Virtual environment not found. Please run fix_everything.bat first.
    pause
    exit
)
call venv\Scripts\activate
python force_reset_users.py
pause
