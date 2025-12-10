# 🎮 ChronoQuest - Time-Trial Puzzle Game

A fast-paced, three-stage time-trial game built with the MERN stack where players compete across progressively challenging rounds.

## 🌟 Features

- **Beautiful Gaming Homepage** with animated starfield background
- **User Authentication** (Sign Up & Login)
- **Three Progressive Game Rounds:**
  - 🧩 Round 1: Maze Escape
  - 🧠 Round 2: Riddle Rush
  - ⚡ Round 3: Reaction Clash
- **Stage-Based Progression** - Complete Round 1 to unlock Round 2, etc.
- **Game Map Interface** showing locked/unlocked stages
- **Time Tracking** for each round
- **User Progress Persistence**

## 🚀 Tech Stack

### Backend
- Node.js + Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React.js
- React Router DOM
- Axios for API calls
- Modern CSS with animations

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher)
- **MongoDB** installed and running locally
- **npm** or **yarn** package manager

## 🛠️ Installation & Setup

### 1. Install MongoDB (if not already installed)

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows/Linux:** Download from [MongoDB Official Website](https://www.mongodb.com/try/download/community)

### 2. Clone and Setup Backend

```bash
# Navigate to backend directory
cd /Users/pradeep/Desktop/full-stack/backend

# Install dependencies
npm install

# Start the backend server
npm run dev
```

The backend will run on **http://localhost:5000**

### 3. Setup Frontend

Open a new terminal:

```bash
# Navigate to frontend directory
cd /Users/pradeep/Desktop/full-stack/frontend

# Install dependencies (if not already done)
npm install

# Start the React app
npm start
```

The frontend will run on **http://localhost:3000**

## 🎯 How to Use

1. **Homepage**: Visit http://localhost:3000 to see the beautiful gaming homepage
2. **Sign Up**: Click "Sign Up" and create an account with username and password
3. **Login**: Use your credentials to log in
4. **Game Map**: After login, you'll see the game map with three rounds
5. **Round 1 Unlocked**: The first round is ready to play (placeholder for now)
6. **Progress System**: Complete Round 1 to unlock Round 2, then Round 3

## 📁 Project Structure

```
full-stack/
├── backend/
│   ├── models/
│   │   └── User.js          # User schema with game progress
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   └── game.js          # Game progress routes
│   ├── .env                 # Environment variables
│   ├── server.js            # Main server file
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── HomePage.js       # Landing page
    │   │   ├── HomePage.css
    │   │   ├── Login.js          # Login component
    │   │   ├── SignUp.js         # Sign up component
    │   │   ├── Auth.css          # Auth styling
    │   │   ├── GameMap.js        # Stage selection map
    │   │   └── GameMap.css
    │   ├── App.js                # Main app with routing
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Game Progress
- `GET /api/game/progress` - Get user's game progress (Protected)
- `POST /api/game/complete-round` - Update round completion (Protected)
- `GET /api/game/leaderboard` - Get global leaderboard (Public)

## 🎨 Current Implementation

✅ **Completed:**
- Beautiful animated homepage with game information
- User authentication (Sign Up & Login)
- Protected routes and JWT token management
- Game map with 3 rounds visualization
- Lock/unlock system based on progress
- Responsive design for all screens
- Backend API for user management and game progress

⏳ **Next Phase:**
- Round 1: Maze Escape game implementation
- Round 2: Riddle Rush game implementation
- Round 3: Reaction Clash game implementation
- Global leaderboard UI
- Timer implementation for each round

## 🎮 Game Progress Logic

```javascript
// User can only access:
Round 1: Always unlocked
Round 2: Unlocked after completing Round 1
Round 3: Unlocked after completing Round 2
```

## 🔒 Security Features

- Passwords hashed with bcryptjs
- JWT token-based authentication
- Protected routes on both frontend and backend
- Token stored in localStorage
- Automatic logout functionality

## 🌈 Design Features

- **Animated starfield background** for immersive gaming feel
- **Gradient color scheme** (Purple, Pink, Blue)
- **Smooth animations** and transitions
- **Responsive design** for mobile and desktop
- **Locked/Unlocked visual states** for game rounds
- **Progress bar** showing completion status

## 🐛 Troubleshooting

**MongoDB Connection Error:**
```bash
# Make sure MongoDB is running
brew services start mongodb-community  # macOS
```

**Port Already in Use:**
```bash
# Backend (5000)
lsof -ti:5000 | xargs kill

# Frontend (3000)
lsof -ti:3000 | xargs kill
```

**CORS Issues:**
- Backend already configured with CORS middleware
- Frontend makes requests to http://localhost:5000

## 👨‍💻 Development

To run in development mode with auto-reload:

**Backend:**
```bash
cd backend
npm run dev  # Uses nodemon
```

**Frontend:**
```bash
cd frontend
npm start    # Auto-reloads on changes
```

## 📝 Environment Variables

Backend `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chronoquest
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## 🚀 Next Steps

1. **Implement Round 1 (Maze Escape)** - Canvas-based maze game
2. **Implement Round 2 (Riddle Rush)** - Question/answer with timer
3. **Implement Round 3 (Reaction Clash)** - Click-based reflex game
4. **Add Leaderboard UI** - Display top players
5. **Add Sound Effects** - Enhance gaming experience
6. **Add Game Over/Success Screens** - Better UX

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ using the MERN Stack**
