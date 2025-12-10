import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import './ReactionGame.css';

const ReactionGame = ({ user }) => {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState('ready'); // ready, countdown, playing, completed
  const [timer, setTimer] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [score, setScore] = useState(0);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [cards, setCards] = useState([]);
  const [countdown, setCountdown] = useState(3);
  const [showConfetti, setShowConfetti] = useState(false);
  const [canFlip, setCanFlip] = useState(true);
  
  const cardSymbols = ['🎮', '⚡', '🎯', '🔥', '💎', '⭐', '🎪', '🎨', '🎭', '🎸', '🎲', '🎰'];

  useEffect(() => {
    let interval;
    if (gameState === 'playing' && startTime) {
      interval = setInterval(() => {
        setTimer(Date.now() - startTime);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [gameState, startTime]);

  const generateCards = () => {
    const numberOfPairs = 6;
    const selectedSymbols = cardSymbols.slice(0, numberOfPairs);
    const cardPairs = [...selectedSymbols, ...selectedSymbols];
    
    return cardPairs
      .map((symbol, index) => ({ id: index, symbol, matched: false }))
      .sort(() => Math.random() - 0.5);
  };

  const startGame = () => {
    setGameState('countdown');
    setCountdown(3);
    
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          setGameState('playing');
          setStartTime(Date.now());
          setCards(generateCards());
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCardClick = (cardId) => {
    if (!canFlip || gameState !== 'playing') return;
    if (flippedCards.includes(cardId)) return;
    if (matchedPairs.includes(cards.find(c => c.id === cardId).symbol)) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setCanFlip(false);
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.symbol === secondCard.symbol) {
        // Match found
        const newMatchedPairs = [...matchedPairs, firstCard.symbol];
        
        setMatchedPairs(newMatchedPairs);
        setScore(score + 100);
        setFlippedCards([]);
        setCanFlip(true);

        // Check if all pairs matched (6 pairs)
        if (newMatchedPairs.length === 6) {
          setTimeout(() => {
            completeGame();
          }, 800);
        }
      } else {
        // No match
        setTimeout(() => {
          setFlippedCards([]);
          setCanFlip(true);
        }, 1000);
      }
    }
  };

  const completeGame = async () => {
    const finalTime = Date.now() - startTime;
    setGameState('completed');
    setTimer(finalTime);
    setShowConfetti(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_BASE_URL}/api/game/complete-round`,
        { round: 3, time: finalTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error('Error saving round time:', error);
    }
  };

  const restartGame = () => {
    setGameState('ready');
    setTimer(0);
    setStartTime(null);
    setScore(0);
    setFlippedCards([]);
    setMatchedPairs([]);
    setCards([]);
    setShowConfetti(false);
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
    <div className="reaction-game">
      <div className="grid-bg"></div>
      <div className="particles"></div>

      {showConfetti && <div className="confetti-container">
        {[...Array(80)].map((_, i) => (
          <div key={i} className="confetti" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            backgroundColor: ['#00f0ff', '#7b2ff7', '#ff006e', '#ffd700'][Math.floor(Math.random() * 4)]
          }}></div>
        ))}
      </div>}

      {/* Header */}
      <header className="reaction-header">
        <button className="btn-back" onClick={goBack}>
          ← Back to Map
        </button>
        <h1 className="reaction-title">
          <span className="round-badge">ROUND 3</span>
          REACTION CLASH
        </h1>
        <div className="timer-display">
          <span className="timer-icon">⏱</span>
          <span className="timer-value">{formatTime(timer)}</span>
        </div>
      </header>

      <div className="reaction-content">
        {/* Ready State */}
        {gameState === 'ready' && (
          <div className="ready-screen">
            <div className="player-info">
              <div className="avatar">{user?.username?.charAt(0).toUpperCase()}</div>
              <h2 className="player-name">{user?.username}</h2>
              <p className="player-status">Ready for the final challenge?</p>
            </div>

            <div className="game-rules">
              <h3>⚡ Memory Match Challenge</h3>
              <div className="rules-list">
                <div className="rule-item">
                  <span className="rule-icon">🎴</span>
                  <p>Find all 6 matching pairs of cards</p>
                </div>
                <div className="rule-item">
                  <span className="rule-icon">🔄</span>
                  <p>Flip cards to find matching pairs</p>
                </div>
                <div className="rule-item">
                  <span className="rule-icon">⚡</span>
                  <p>Match all pairs as fast as possible</p>
                </div>
                <div className="rule-item">
                  <span className="rule-icon">🏆</span>
                  <p>Earn 100 points for each match!</p>
                </div>
              </div>
            </div>

            <button className="btn-start" onClick={startGame}>
              <span>START CHALLENGE</span>
              <span className="btn-icon">🚀</span>
            </button>
          </div>
        )}

        {/* Countdown State */}
        {gameState === 'countdown' && (
          <div className="countdown-screen">
            <div className="countdown-number">{countdown}</div>
            <p className="countdown-text">Get Ready!</p>
          </div>
        )}

        {/* Playing State */}
        {gameState === 'playing' && (
          <div className="playing-screen">
            {/* Stats Bar */}
            <div className="stats-bar">
              <div className="stat-item">
                <span className="stat-label">Score</span>
                <span className="stat-value score-glow">{score}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Pairs Found</span>
                <span className="stat-value">{matchedPairs.length}/6</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="round-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(matchedPairs.length / 6) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="cards-grid">
              {cards.map((card) => {
                const isFlipped = flippedCards.includes(card.id) || matchedPairs.includes(card.symbol);
                const isMatched = matchedPairs.includes(card.symbol);
                
                return (
                  <div
                    key={card.id}
                    className={`card-wrapper ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
                    onClick={() => handleCardClick(card.id)}
                  >
                    <div className="card">
                      <div className="card-front">
                        <div className="card-pattern"></div>
                        <span className="card-logo">?</span>
                      </div>
                      <div className="card-back">
                        <span className="card-symbol">{card.symbol}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Completed State */}
        {gameState === 'completed' && (
          <div className="completed-screen">
            <div className="completion-card">
              <div className="trophy-icon">🏆</div>
              <h2 className="completion-title">Challenge Complete!</h2>
              
              <div className="stats-grid">
                <div className="stat-box">
                  <span className="stat-label">Total Time</span>
                  <span className="stat-value">{formatTime(timer)}</span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Final Score</span>
                  <span className="stat-value score-highlight">{score}</span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Pairs Matched</span>
                  <span className="stat-value">6</span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Perfect Match</span>
                  <span className="stat-value">✓</span>
                </div>
              </div>

              <div className="completion-message">
                <p className="message-text">
                  {score >= 500 
                    ? "🌟 Outstanding! Lightning-fast reflexes!" 
                    : score >= 400
                    ? "🎉 Excellent work! Sharp memory skills!"
                    : "💪 Great job! You completed all rounds!"}
                </p>
                <p className="final-hint">🎊 You've completed all 3 rounds of ChronoQuest!</p>
                <p className="leaderboard-hint">Check the leaderboard to see your ranking!</p>
              </div>

              <div className="completion-actions">
                <button className="btn-continue" onClick={goBack}>
                  <span>RETURN TO MAP</span>
                  <span className="btn-icon">→</span>
                </button>
                <button className="btn-restart-alt" onClick={restartGame}>
                  Play Again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReactionGame;
