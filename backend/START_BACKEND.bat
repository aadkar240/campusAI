@echo off
echo ========================================
echo   Starting Backend Server
echo ========================================
echo.
echo This window will stay open while the server runs.
echo DO NOT CLOSE THIS WINDOW!
echo.
echo Waiting for server to start...
echo.

cd /d "%~dp0"
set PYTHONIOENCODING=utf-8
set PYTHONUTF8=1

call venv\Scripts\python.exe -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

pause
