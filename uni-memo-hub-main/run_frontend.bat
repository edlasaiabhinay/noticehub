@echo off
cd /d "%~dp0"
echo Starting Frontend...
call npm install
call npm run dev
pause
