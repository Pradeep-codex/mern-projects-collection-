import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import './MazeGame.css';

const MazeGame = ({ user }) => {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState('ready'); // ready, playing, completed
  const [timer, setTimer] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [playerPos, setPlayerPos] = useState({ x: 0, y: 0 });
  const [maze, setMaze] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const MAZE_SIZE = 15;
  const CELL_SIZE = 40;

  // Generate maze using recursive backtracking
  const generateMaze = useCallback(() => {
    const grid = Array(MAZE_SIZE).fill(null).map(() => 
      Array(MAZE_SIZE).fill(null).map(() => ({
        top: true,
        right: true,
        bottom: true,
        left: true,
        visited: false
      }))
    );

    const stack = [];
    let current = { x: 0, y: 0 };
    grid[0][0].visited = true;
    stack.push(current);

    while (stack.length > 0) {
      const neighbors = [];
      const { x, y } = current;

      if (y > 0 && !grid[y - 1][x].visited) neighbors.push({ x, y: y - 1, dir: 'top' });
      if (x < MAZE_SIZE - 1 && !grid[y][x + 1].visited) neighbors.push({ x: x + 1, y, dir: 'right' });
      if (y < MAZE_SIZE - 1 && !grid[y + 1][x].visited) neighbors.push({ x, y: y + 1, dir: 'bottom' });
      if (x > 0 && !grid[y][x - 1].visited) neighbors.push({ x: x - 1, y, dir: 'left' });

      if (neighbors.length > 0) {
        const next = neighbors[Math.floor(Math.random() * neighbors.length)];
        
        if (next.dir === 'top') {
          grid[y][x].top = false;
          grid[next.y][next.x].bottom = false;
        } else if (next.dir === 'right') {
          grid[y][x].right = false;
          grid[next.y][next.x].left = false;
        } else if (next.dir === 'bottom') {
          grid[y][x].bottom = false;
          grid[next.y][next.x].top = false;
        } else if (next.dir === 'left') {
          grid[y][x].left = false;
          grid[next.y][next.x].right = false;
        }

        grid[next.y][next.x].visited = true;
        stack.push(next);
        current = next;
      } else {
        current = stack.pop();
      }
    }

    return grid;
  }, []);

  useEffect(() => {
    setMaze(generateMaze());
  }, [generateMaze]);

  // Timer effect
  useEffect(() => {
    let interval;
    if (gameState === 'playing' && startTime) {
      interval = setInterval(() => {
        setTimer(Date.now() - startTime);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [gameState, startTime]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameState !== 'playing') return;

      const { x, y } = playerPos;
      let newPos = { ...playerPos };

      if (e.key === 'ArrowUp' && y > 0 && !maze[y][x].top) {
        newPos.y = y - 1;
      } else if (e.key === 'ArrowRight' && x < MAZE_SIZE - 1 && !maze[y][x].right) {
        newPos.x = x + 1;
      } else if (e.key === 'ArrowDown' && y < MAZE_SIZE - 1 && !maze[y][x].bottom) {
        newPos.y = y + 1;
      } else if (e.key === 'ArrowLeft' && x > 0 && !maze[y][x].left) {
        newPos.x = x - 1;
      }

      setPlayerPos(newPos);

      // Check if reached exit
      if (newPos.x === MAZE_SIZE - 1 && newPos.y === MAZE_SIZE - 1) {
        completeGame();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState, playerPos, maze]);

  // Touch/Mobile controls
  const movePlayer = (direction) => {
    if (gameState !== 'playing') return;

    const { x, y } = playerPos;
    let newPos = { ...playerPos };

    if (direction === 'up' && y > 0 && !maze[y][x].top) {
      newPos.y = y - 1;
    } else if (direction === 'right' && x < MAZE_SIZE - 1 && !maze[y][x].right) {
      newPos.x = x + 1;
    } else if (direction === 'down' && y < MAZE_SIZE - 1 && !maze[y][x].bottom) {
      newPos.y = y + 1;
    } else if (direction === 'left' && x > 0 && !maze[y][x].left) {
      newPos.x = x - 1;
    }

    setPlayerPos(newPos);

    // Check if reached exit
    if (newPos.x === MAZE_SIZE - 1 && newPos.y === MAZE_SIZE - 1) {
      completeGame();
    }
  };

  const startGame = () => {
    setGameState('playing');
    setStartTime(Date.now());
    setTimer(0);
    setPlayerPos({ x: 0, y: 0 });
  };

  const restartGame = () => {
    setGameState('ready');
    setTimer(0);
    setStartTime(null);
    setPlayerPos({ x: 0, y: 0 });
    setMaze(generateMaze());
    setShowConfetti(false);
  };

  const completeGame = async () => {
    const finalTime = Date.now() - startTime;
    setGameState('completed');
    setTimer(finalTime);
    setShowConfetti(true);

    // Save time to backend
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_BASE_URL}/api/game/complete-round`,
        { round: 1, time: finalTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error('Error saving round time:', error);
    }
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  const goBack = () => {
    navigate('/game');
  };

  return (
    <div className="maze-game">
      <div className="grid-bg"></div>
      <div className="particles"></div>

      {showConfetti && <div className="confetti-container">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="confetti" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            backgroundColor: ['#00f0ff', '#7b2ff7', '#ff006e', '#ffd700'][Math.floor(Math.random() * 4)]
          }}></div>
        ))}
      </div>}

      {/* Header */}
      <header className="maze-header">
        <button className="btn-back" onClick={goBack}>
          ← Back to Map
        </button>
        <h1 className="maze-title">
          <span className="round-badge">ROUND 1</span>
          MAZE ESCAPE
        </h1>
        <div className="timer-display">
          <span className="timer-icon">⏱</span>
          <span className="timer-value">{formatTime(timer)}</span>
        </div>
      </header>

      <div className="maze-content">
        {/* Game Status Panel */}
        <div className="status-panel">
          <div className="player-info">
            <div className="avatar">{user?.username?.charAt(0).toUpperCase()}</div>
            <div>
              <p className="player-name">{user?.username}</p>
              <p className="player-status">
                {gameState === 'ready' && '🎮 Ready to Start'}
                {gameState === 'playing' && '⚡ Playing...'}
                {gameState === 'completed' && '✅ Completed!'}
              </p>
            </div>
          </div>

          <div className="instructions">
            <h3>🎯 Objective</h3>
            <p>Navigate from START (green) to EXIT (red) as fast as possible!</p>
            
            <h3>🕹️ Controls</h3>
            <div className="controls-grid">
              <div className="control-key">↑</div>
              <div className="control-key">→</div>
              <div className="control-key">↓</div>
              <div className="control-key">←</div>
            </div>
            <p className="control-hint">Use arrow keys or touch buttons below</p>
          </div>

          <div className="action-buttons">
            {gameState === 'ready' && (
              <button className="btn-start" onClick={startGame}>
                <span>START GAME</span>
                <span className="btn-icon">🚀</span>
              </button>
            )}
            {gameState === 'playing' && (
              <button className="btn-restart" onClick={restartGame}>
                <span>RESTART</span>
                <span className="btn-icon">🔄</span>
              </button>
            )}
            {gameState === 'completed' && (
              <>
                <div className="completion-message">
                  <h2>🎉 Congratulations!</h2>
                  <p className="final-time">Time: {formatTime(timer)}</p>
                  <p className="next-hint">Round 2 is now unlocked!</p>
                </div>
                <button className="btn-continue" onClick={goBack}>
                  <span>CONTINUE TO MAP</span>
                  <span className="btn-icon">→</span>
                </button>
                <button className="btn-restart-alt" onClick={restartGame}>
                  Play Again
                </button>
              </>
            )}
          </div>

          {/* Mobile Touch Controls */}
          {gameState === 'playing' && (
            <div className="mobile-controls">
              <div className="dpad">
                <button className="dpad-btn up" onClick={() => movePlayer('up')}>↑</button>
                <div className="dpad-middle">
                  <button className="dpad-btn left" onClick={() => movePlayer('left')}>←</button>
                  <div className="dpad-center"></div>
                  <button className="dpad-btn right" onClick={() => movePlayer('right')}>→</button>
                </div>
                <button className="dpad-btn down" onClick={() => movePlayer('down')}>↓</button>
              </div>
            </div>
          )}
        </div>

        {/* Maze Grid */}
        <div className="maze-container">
          <div 
            className="maze-grid"
            style={{
              width: MAZE_SIZE * CELL_SIZE,
              height: MAZE_SIZE * CELL_SIZE,
            }}
          >
            {maze.map((row, y) => 
              row.map((cell, x) => (
                <div
                  key={`${x}-${y}`}
                  className={`maze-cell ${
                    x === 0 && y === 0 ? 'start-cell' : ''
                  } ${
                    x === MAZE_SIZE - 1 && y === MAZE_SIZE - 1 ? 'exit-cell' : ''
                  }`}
                  style={{
                    left: x * CELL_SIZE,
                    top: y * CELL_SIZE,
                    width: CELL_SIZE,
                    height: CELL_SIZE,
                    borderTop: cell.top ? '3px solid rgba(0, 240, 255, 0.6)' : 'none',
                    borderRight: cell.right ? '3px solid rgba(0, 240, 255, 0.6)' : 'none',
                    borderBottom: cell.bottom ? '3px solid rgba(0, 240, 255, 0.6)' : 'none',
                    borderLeft: cell.left ? '3px solid rgba(0, 240, 255, 0.6)' : 'none',
                  }}
                >
                  {x === 0 && y === 0 && (
                    <span className="cell-label start">START</span>
                  )}
                  {x === MAZE_SIZE - 1 && y === MAZE_SIZE - 1 && (
                    <span className="cell-label exit">EXIT</span>
                  )}
                </div>
              ))
            )}
            
            {/* Player */}
            {gameState !== 'ready' && (
              <div
                className="player"
                style={{
                  left: playerPos.x * CELL_SIZE + CELL_SIZE / 2,
                  top: playerPos.y * CELL_SIZE + CELL_SIZE / 2,
                }}
              >
                <div className="player-inner">🎮</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MazeGame;
