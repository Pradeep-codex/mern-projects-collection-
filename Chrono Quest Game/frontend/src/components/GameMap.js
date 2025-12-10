import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import './GameMap.css';

const GameMap = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [gameProgress, setGameProgress] = useState({
    round1Completed: false,
    round2Completed: false,
    round3Completed: false,
    round1Time: null,
    round2Time: null,
    round3Time: null,
    totalTime: null
  });

  useEffect(() => {
    // Fetch user's game progress from backend
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_BASE_URL}/api/game/progress`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setGameProgress(response.data.gameProgress);
      } catch (error) {
        console.error('Error fetching progress:', error);
      }
    };

    fetchProgress();
  }, []);

  const isRound1Unlocked = true;
  const isRound2Unlocked = gameProgress.round1Completed;
  const isRound3Unlocked = gameProgress.round2Completed;

  const formatTime = (milliseconds) => {
    if (!milliseconds) return 'N/A';
    const seconds = (milliseconds / 1000).toFixed(2);
    return `${seconds}s`;
  };

  const handleRoundClick = (round) => {
    if (round === 1 && !isRound1Unlocked) return;
    if (round === 2 && !isRound2Unlocked) return;
    if (round === 3 && !isRound3Unlocked) return;
    
    // Navigate to respective game round
    if (round === 1) {
      navigate('/game/maze');
    } else if (round === 2) {
      navigate('/game/riddle');
    } else if (round === 3) {
      navigate('/game/reaction');
    }
  };

  return (
    <div className="game-map">
      <div className="grid-bg"></div>
      <div className="particles"></div>

      {/* Header */}
      <header className="game-header">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">CHRONOQUEST</span>
        </div>
        <div className="header-right">
          <div className="user-profile">
            <div className="avatar">{user.username.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <span className="username">{user.username}</span>
              <span className="user-label">Player</span>
            </div>
          </div>
          <button className="btn-logout" onClick={onLogout}>
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="game-content">
        <div className="welcome-section">
          <h2 className="welcome-title">YOUR QUEST AWAITS</h2>
          <p className="welcome-subtitle">Complete challenges sequentially to unlock your path to glory</p>
        </div>

        {/* Rounds Map */}
        <div className="rounds-map">
          {/* Round 1 */}
          <div 
            className={`round-node ${isRound1Unlocked ? 'unlocked' : 'locked'} ${gameProgress.round1Completed ? 'completed' : ''}`}
            onClick={() => isRound1Unlocked && handleRoundClick(1)}
            style={{ cursor: isRound1Unlocked ? 'pointer' : 'not-allowed' }}
          >
            <div className="round-circle">
              <div className="round-number">1</div>
              <div className="round-icon">🧩</div>
            </div>
            <div className="round-info">
              <h3>Maze Escape</h3>
              <p className="round-description">Navigate through the maze</p>
              {gameProgress.round1Completed ? (
                <div className="round-status completed">
                  ✓ Completed
                  <span className="time-badge">{formatTime(gameProgress.round1Time)}</span>
                </div>
              ) : (
                <div className="round-status">
                  {isRound1Unlocked ? '🎮 Play Now' : '🔒 Locked'}
                </div>
              )}
            </div>
          </div>

          {/* Connector */}
          <div className={`connector ${isRound2Unlocked ? 'active' : ''}`}>
            <div className="connector-line"></div>
          </div>

          {/* Round 2 */}
          <div 
            className={`round-node ${isRound2Unlocked ? 'unlocked' : 'locked'} ${gameProgress.round2Completed ? 'completed' : ''}`}
            onClick={() => isRound2Unlocked && handleRoundClick(2)}
            style={{ cursor: isRound2Unlocked ? 'pointer' : 'not-allowed' }}
          >
            <div className="round-circle">
              <div className="round-number">2</div>
              <div className="round-icon">🧠</div>
            </div>
            <div className="round-info">
              <h3>Riddle Rush</h3>
              <p className="round-description">Solve the riddles quickly</p>
              {gameProgress.round2Completed ? (
                <div className="round-status completed">
                  ✓ Completed
                  <span className="time-badge">{formatTime(gameProgress.round2Time)}</span>
                </div>
              ) : (
                <div className="round-status">
                  {isRound2Unlocked ? '🎮 Play Now' : '🔒 Complete Round 1'}
                </div>
              )}
            </div>
          </div>

          {/* Connector */}
          <div className={`connector ${isRound3Unlocked ? 'active' : ''}`}>
            <div className="connector-line"></div>
          </div>

          {/* Round 3 */}
          <div 
            className={`round-node ${isRound3Unlocked ? 'unlocked' : 'locked'} ${gameProgress.round3Completed ? 'completed' : ''}`}
            onClick={() => isRound3Unlocked && handleRoundClick(3)}
            style={{ cursor: isRound3Unlocked ? 'pointer' : 'not-allowed' }}
          >
            <div className="round-circle">
              <div className="round-number">3</div>
              <div className="round-icon">⚡</div>
            </div>
            <div className="round-info">
              <h3>Reaction Clash</h3>
              <p className="round-description">Test your reflexes</p>
              {gameProgress.round3Completed ? (
                <div className="round-status completed">
                  ✓ Completed
                  <span className="time-badge">{formatTime(gameProgress.round3Time)}</span>
                </div>
              ) : (
                <div className="round-status">
                  {isRound3Unlocked ? '🎮 Play Now' : '🔒 Complete Round 2'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        {gameProgress.totalTime && (
          <div className="stats-section">
            <h3>🏆 Your Total Time</h3>
            <div className="total-time">{formatTime(gameProgress.totalTime)}</div>
            <p>All rounds completed! Check the leaderboard!</p>
          </div>
        )}

        {/* Progress Indicator */}
        <div className="progress-section">
          <h4>Overall Progress</h4>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{
                width: `${((gameProgress.round1Completed ? 1 : 0) + 
                         (gameProgress.round2Completed ? 1 : 0) + 
                         (gameProgress.round3Completed ? 1 : 0)) * 33.33}%`
              }}
            ></div>
          </div>
          <p className="progress-text">
            {(gameProgress.round1Completed ? 1 : 0) + 
             (gameProgress.round2Completed ? 1 : 0) + 
             (gameProgress.round3Completed ? 1 : 0)} / 3 Rounds Completed
          </p>
        </div>
      </div>
    </div>
  );
};

export default GameMap;
