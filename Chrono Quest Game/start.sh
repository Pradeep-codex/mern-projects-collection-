#!/bin/bash

echo "🎮 Starting ChronoQuest Game..."
echo ""
echo "📍 Ports:"
echo "   Backend:  http://localhost:5001"
echo "   Frontend: http://localhost:3001"
echo ""
echo "⚠️  Make sure MongoDB is running!"
echo ""
echo "Opening terminals..."

# Start backend
osascript -e 'tell app "Terminal" to do script "cd /Users/pradeep/Desktop/full-stack/backend && echo \"Starting Backend on port 5001...\" && npm run dev"'

# Wait 2 seconds
sleep 2

# Start frontend
osascript -e 'tell app "Terminal" to do script "cd /Users/pradeep/Desktop/full-stack/frontend && echo \"Starting Frontend on port 3001...\" && npm start"'

echo "✅ ChronoQuest servers starting in new terminals!"
echo ""
echo "🌐 Open browser to: http://localhost:3001"
