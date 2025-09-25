#!/bin/bash

# Nutrition Calculator Launch Script
echo "🧮 Starting Nutrition Calculator..."
echo "📂 Serving from: $(pwd)"

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "🚀 Starting server with Python 3..."
    echo "🌐 Open your browser and go to: http://localhost:8080"
    echo "⏹️  Press Ctrl+C to stop the server"
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "🚀 Starting server with Python 2..."
    echo "🌐 Open your browser and go to: http://localhost:8080"
    echo "⏹️  Press Ctrl+C to stop the server"
    python -m SimpleHTTPServer 8080
else
    echo "❌ Python not found. Please install Python or open index.html directly in your browser."
    echo "💡 You can also use any other web server to serve these files."
fi