# 🎮 ChronoQuest - Quick Start Guide

## Port Configuration
- **Frontend**: http://localhost:3001
- **Backend**: http://localhost:5001
- **MongoDB**: mongodb://localhost:27017

## Running Your Projects Side by Side

### Your Other Project (Ports 3000 & 5000)
Terminal 1:
```bash
cd /path/to/your/other/project/backend
npm run dev  # Runs on port 5000
```

Terminal 2:
```bash
cd /path/to/your/other/project/frontend
npm start  # Runs on port 3000
```

### ChronoQuest Game (Ports 3001 & 5001)

**Option 1: Use the startup script**
```bash
cd /Users/pradeep/Desktop/full-stack
./start.sh
```

**Option 2: Manual start**

Terminal 3:
```bash
cd /Users/pradeep/Desktop/full-stack/backend
npm run dev  # Runs on port 5001
```

Terminal 4:
```bash
cd /Users/pradeep/Desktop/full-stack/frontend
npm start  # Runs on port 3001
```

## MongoDB Setup (Required for Both Projects)

Since you already have MongoDB for your other project, ChronoQuest will use the same MongoDB instance.

**If MongoDB is not running**, start it with ONE of these:

### If you have MongoDB installed:
```bash
mongod --dbpath ~/data/db
```

### If using MongoDB Atlas (Cloud):
Update `backend/.env` with your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chronoquest
```

### If using Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Accessing Your Apps
- **Your Other Project**: http://localhost:3000
- **ChronoQuest Game**: http://localhost:3001

Both can run at the same time! 🚀
