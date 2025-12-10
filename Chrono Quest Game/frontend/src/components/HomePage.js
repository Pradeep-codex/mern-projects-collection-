
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/game/leaderboard`);
      setLeaderboard(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      setLoading(false);
    }
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="homepage">
      {/* Animated Background */}
      <div className="grid-bg"></div>
      <div className="particles"></div>
      
      {/* Header */}
      <header className="homepage-header">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">CHRONOQUEST</span>
        </div>
        <div className="header-actions">
          <button className="btn-header btn-login" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="btn-header btn-signup" onClick={() => navigate('/signup')}>
            Sign Up
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="homepage-content">
        <div className="hero-section">
          <div className="hero-badge">🎮 Time-Trial Challenge</div>
          <h1 className="hero-title">
            <span className="title-line">MASTER THE</span>
            <span className="title-main">CHRONO</span>
            <span className="title-main accent">QUEST</span>
          </h1>
          <p className="hero-subtitle">Three legendary challenges. One ultimate timer. Prove your worth.</p>
          
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => navigate('/signup')}>
              <span>Start Your Journey</span>
              <span className="btn-arrow">→</span>
            </button>
            <button className="btn-secondary" onClick={() => navigate('/login')}>
              <span>Continue Quest</span>
            </button>
          </div>
        </div>

        {/* Challenges Section */}
        <div className="challenges-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">🎮</span>
              SELECT YOUR CHALLENGE
            </h2>
            <p className="section-subtitle">Three epic game modes. Master them all.</p>
          </div>

          <div className="challenges-grid">
            {/* Game Card 1 - Maze Escape */}
            <div className="game-card maze-card">
              <div className="game-card-glow"></div>
              <div className="game-card-header">
                <div className="game-badge">ROUND 1</div>
                <div className="game-difficulty">⭐⭐</div>
              </div>
              
              <div className="game-card-body">
                <div className="game-icon-large">
                  <div className="icon-bg maze-bg"></div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
                  </svg>
                </div>
                
                <h3 className="game-title">MAZE ESCAPE</h3>
                <p className="game-tagline">Navigate • Explore • Escape</p>
                <p className="game-description">
                  Navigate through a mysterious 15×15 labyrinth. Find the hidden exit before time runs out. 
                  Use arrow keys to guide your way through the twisting corridors.
                </p>

                <div className="game-features">
                  <div className="feature-tag">
                    <span className="tag-icon">🗺️</span>
                    <span>15×15 Grid</span>
                  </div>
                  <div className="feature-tag">
                    <span className="tag-icon">⏱️</span>
                    <span>Time Attack</span>
                  </div>
                  <div className="feature-tag">
                    <span className="tag-icon">🎯</span>
                    <span>Precision</span>
                  </div>
                </div>
              </div>

              <div className="game-card-footer">
                <button className="play-game-btn" onClick={() => navigate('/signup')}>
                  <span>Play Now</span>
                  <span className="play-icon">▶</span>
                </button>
              </div>
            </div>

            {/* Game Card 2 - Riddle Rush */}
            <div className="game-card riddle-card featured">
              <div className="game-card-glow"></div>
              <div className="featured-badge">MOST POPULAR</div>
              <div className="game-card-header">
                <div className="game-badge">ROUND 2</div>
                <div className="game-difficulty">⭐⭐⭐</div>
              </div>
              
              <div className="game-card-body">
                <div className="game-icon-large">
                  <div className="icon-bg riddle-bg"></div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                </div>
                
                <h3 className="game-title">RIDDLE RUSH</h3>
                <p className="game-tagline">Think • Solve • Conquer</p>
                <p className="game-description">
                  Challenge your intellect with 5 mind-bending riddles. Use hints strategically or skip tough ones. 
                  But remember - time penalties await wrong answers!
                </p>

                <div className="game-features">
                  <div className="feature-tag">
                    <span className="tag-icon">🧩</span>
                    <span>5 Riddles</span>
                  </div>
                  <div className="feature-tag">
                    <span className="tag-icon">💡</span>
                    <span>Hint System</span>
                  </div>
                  <div className="feature-tag">
                    <span className="tag-icon">🧠</span>
                    <span>Brain Power</span>
                  </div>
                </div>
              </div>

              <div className="game-card-footer">
                <button className="play-game-btn" onClick={() => navigate('/signup')}>
                  <span>Play Now</span>
                  <span className="play-icon">▶</span>
                </button>
              </div>
            </div>

            {/* Game Card 3 - Reaction Clash */}
            <div className="game-card reaction-card">
              <div className="game-card-glow"></div>
              <div className="game-card-header">
                <div className="game-badge">ROUND 3</div>
                <div className="game-difficulty">⭐⭐⭐⭐</div>
              </div>
              
              <div className="game-card-body">
                <div className="game-icon-large">
                  <div className="icon-bg reaction-bg"></div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                </div>
                
                <h3 className="game-title">REACTION CLASH</h3>
                <p className="game-tagline">Match • Memorize • Master</p>
                <p className="game-description">
                  Test your memory and reflexes! Flip cards to find 6 matching pairs. 
                  Remember their positions and match them all to win.
                </p>

                <div className="game-features">
                  <div className="feature-tag">
                    <span className="tag-icon">🃏</span>
                    <span>Memory Match</span>
                  </div>
                  <div className="feature-tag">
                    <span className="tag-icon">⚡</span>
                    <span>Quick Reflexes</span>
                  </div>
                  <div className="feature-tag">
                    <span className="tag-icon">🎯</span>
                    <span>Focus</span>
                  </div>
                </div>
              </div>

              <div className="game-card-footer">
                <button className="play-game-btn" onClick={() => navigate('/signup')}>
                  <span>Play Now</span>
                  <span className="play-icon">▶</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Leaderboard Section */}
        <div className="leaderboard-section">
          <div className="section-header">
            <div className="leaderboard-title-wrapper">
              <span className="leaderboard-trophy">🏆</span>
              <h2 className="section-title">GLOBAL LEADERBOARD</h2>
            </div>
            <p className="section-subtitle">Top Players Who Completed All 3 Challenges</p>
          </div>

          <div className="leaderboard-container">
            {loading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading rankings...</p>
              </div>
            ) : leaderboard.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🎮</span>
                <h3>No Champions Yet!</h3>
                <p>Be the first to complete all three challenges and claim the throne!</p>
                <button className="btn-primary" onClick={() => navigate('/signup')}>
                  <span>Start Challenge</span>
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            ) : (
              <div className="leaderboard-table">
                <div className="leaderboard-header">
                  <div className="header-rank">Rank</div>
                  <div className="header-player">Player</div>
                  <div className="header-rounds">Rounds</div>
                  <div className="header-time">Total Time</div>
                </div>
                {leaderboard.map((player, index) => (
                  <div 
                    key={player._id} 
                    className={`leaderboard-row ${index < 3 ? `rank-${index + 1}` : ''}`}
                  >
                    <div className="row-rank">
                      {index === 0 && <span className="medal gold">🥇</span>}
                      {index === 1 && <span className="medal silver">🥈</span>}
                      {index === 2 && <span className="medal bronze">🥉</span>}
                      {index > 2 && <span className="rank-number">#{index + 1}</span>}
                    </div>
                    <div className="row-player">
                      <div className="player-avatar">{player.username.charAt(0).toUpperCase()}</div>
                      <span className="player-name">{player.username}</span>
                    </div>
                    <div className="row-rounds">
                      <span className="round-badge completed">Round 1</span>
                      <span className="round-badge completed">Round 2</span>
                      <span className="round-badge completed">Round 3</span>
                    </div>
                    <div className="row-time">
                      <span className="time-value">{formatTime(player.gameProgress.totalTime)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="leaderboard-cta">
            <p className="cta-text">Think you can beat them?</p>
            <button className="btn-primary" onClick={() => navigate('/signup')}>
              <span>Join the Competition</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="features-section">
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🏆</div>
              <h4>Global Competition</h4>
              <p>Compete with players worldwide</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⏱</div>
              <h4>Precision Timing</h4>
              <p>Every millisecond matters</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🎮</div>
              <h4>Progressive Unlock</h4>
              <p>Master each stage to advance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
