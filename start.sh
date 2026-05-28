#!/bin/bash

# Amber Student Floor Plan Standardizer - Start Script

echo "╔══════════════════════════════════════════════════════════╗"
echo "║                                                          ║"
echo "║   Amber Student Floor Plan Standardizer - Starting...   ║"
echo "║                                                          ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo ""

# Start backend
echo "🚀 Starting backend API..."
cd backend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start backend in background
npm start &
BACKEND_PID=$!

echo "✓ Backend started (PID: $BACKEND_PID)"
echo ""

# Wait for backend to be ready
echo "⏳ Waiting for backend to be ready..."
sleep 3

# Check if backend is running
if curl -s http://localhost:3000/api/health > /dev/null; then
    echo "✓ Backend is ready!"
else
    echo "⚠️  Backend might not be ready yet, but continuing..."
fi

echo ""

# Go back to root
cd ..

# Start frontend server
echo "🌐 Starting frontend server..."

# Check if port 8000 is already in use
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠️  Port 8000 is already in use. Trying port 8001..."
    FRONTEND_PORT=8001
else
    FRONTEND_PORT=8000
fi

# Try different methods to start HTTP server
if command -v python3 &> /dev/null; then
    echo "Using Python 3 on port $FRONTEND_PORT..."
    python3 -m http.server $FRONTEND_PORT &
    FRONTEND_PID=$!
elif command -v python &> /dev/null; then
    echo "Using Python 2 on port $FRONTEND_PORT..."
    python -m SimpleHTTPServer $FRONTEND_PORT &
    FRONTEND_PID=$!
elif command -v php &> /dev/null; then
    echo "Using PHP on port $FRONTEND_PORT..."
    php -S localhost:$FRONTEND_PORT &
    FRONTEND_PID=$!
else
    echo "⚠️  No HTTP server found. Installing http-server..."
    npm install -g http-server
    http-server -p $FRONTEND_PORT &
    FRONTEND_PID=$!
fi

echo "✓ Frontend started (PID: $FRONTEND_PID)"
echo ""

echo "╔══════════════════════════════════════════════════════════╗"
echo "║                                                          ║"
echo "║              ✅ SYSTEM READY! ✅                         ║"
echo "║                                                          ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""
echo "🎯 Open in browser:"
echo "   http://localhost:$FRONTEND_PORT"
echo ""
echo "📊 Backend API:"
echo "   http://localhost:3000/api/health"
echo ""
echo "⏹️  To stop: Press Ctrl+C"
echo ""

# Open browser
if command -v open &> /dev/null; then
    echo "🌐 Opening browser..."
    sleep 2
    open http://localhost:$FRONTEND_PORT
elif command -v xdg-open &> /dev/null; then
    echo "🌐 Opening browser..."
    sleep 2
    xdg-open http://localhost:$FRONTEND_PORT
fi

# Wait for user to stop
wait
