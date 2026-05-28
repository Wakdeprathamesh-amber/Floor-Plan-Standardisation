#!/bin/bash

# Stop Amber Student Floor Plan Standardizer

echo "🛑 Stopping Amber Student Floor Plan Standardizer..."
echo ""

# Kill backend (port 3000)
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "Stopping backend (port 3000)..."
    kill -9 $(lsof -t -i:3000) 2>/dev/null
    echo "✓ Backend stopped"
else
    echo "Backend not running"
fi

# Kill frontend (port 8000)
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "Stopping frontend (port 8000)..."
    kill -9 $(lsof -t -i:8000) 2>/dev/null
    echo "✓ Frontend stopped"
else
    echo "Frontend not running on port 8000"
fi

# Kill frontend (port 8001 - alternate)
if lsof -Pi :8001 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "Stopping frontend (port 8001)..."
    kill -9 $(lsof -t -i:8001) 2>/dev/null
    echo "✓ Frontend stopped"
fi

echo ""
echo "✅ All services stopped!"
echo ""
