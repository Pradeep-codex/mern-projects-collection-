import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/HomePage';
import Login from './components/Login';
import SignUp from './components/SignUp';
import GameMap from './components/GameMap';
import MazeGame from './components/MazeGame';
import RiddleGame from './components/RiddleGame';
import ReactionGame from './components/ReactionGame';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            isAuthenticated ? 
            <Navigate to="/game" /> : 
            <HomePage />
          } 
        />
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/game" /> : 
            <Login onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/signup" 
          element={
            isAuthenticated ? 
            <Navigate to="/game" /> : 
            <SignUp onSignUp={handleLogin} />
          } 
        />
        <Route 
          path="/game" 
          element={
            isAuthenticated ? 
            <GameMap user={user} onLogout={handleLogout} /> : 
            <Navigate to="/" />
          } 
        />
        <Route 
          path="/game/maze" 
          element={
            isAuthenticated ? 
            <MazeGame user={user} /> : 
            <Navigate to="/" />
          } 
        />
        <Route 
          path="/game/riddle" 
          element={
            isAuthenticated ? 
            <RiddleGame user={user} /> : 
            <Navigate to="/" />
          } 
        />
        <Route 
          path="/game/reaction" 
          element={
            isAuthenticated ? 
            <ReactionGame user={user} /> : 
            <Navigate to="/" />
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
