@echo off
REM Amber Student Floor Plan Standardizer - Start Script (Windows)

echo ╔══════════════════════════════════════════════════════════╗
echo ║                                                          ║
echo ║   Amber Student Floor Plan Standardizer - Starting...   ║
echo ║                                                          ║
echo ╚══════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js found
echo.

REM Start backend
echo 🚀 Starting backend API...
cd backend

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
)

REM Start backend
start "Backend API" cmd /k npm start

echo ✓ Backend started
echo.

REM Wait for backend
echo ⏳ Waiting for backend to be ready...
timeout /t 5 /nobreak >nul

REM Go back to root
cd ..

REM Start frontend
echo 🌐 Starting frontend server...
start "Frontend Server" cmd /k python -m http.server 8000

echo ✓ Frontend started
echo.

echo ╔══════════════════════════════════════════════════════════╗
echo ║                                                          ║
echo ║              ✅ SYSTEM READY! ✅                         ║
echo ║                                                          ║
echo ╚══════════════════════════════════════════════════════════╝
echo.
echo 🎯 Open in browser:
echo    http://localhost:8000
echo.
echo 📊 Backend API:
echo    http://localhost:3000/api/health
echo.
echo ⏹️  To stop: Close the terminal windows
echo.

REM Open browser
timeout /t 2 /nobreak >nul
start http://localhost:8000

pause
