import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import './RiddleGame.css';

const RiddleGame = ({ user }) => {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState('ready'); // ready, playing, completed
  const [timer, setTimer] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState([]);

  const riddles = [
    {
      question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
      answer: "echo",
      hint: "You might hear me in a canyon or empty room"
    },
    {
      question: "What has keys but no locks, space but no room, and you can enter but can't go inside?",
      answer: "keyboard",
      hint: "You're probably using one right now"
    },
    {
      question: "I'm tall when I'm young and short when I'm old. What am I?",
      answer: "candle",
      hint: "I give light and melt away"
    },
    {
      question: "What gets wet while drying?",
      answer: "towel",
      hint: "You use me after a shower"
    },
    {
      question: "What has hands but cannot clap?",
      answer: "clock",
      hint: "I help you tell time"
    }
  ];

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

  const startGame = () => {
    setGameState('playing');
    setStartTime(Date.now());
    setTimer(0);
    setCurrentRiddleIndex(0);
    setScore(0);
    setSkippedCount(0);
    setUserAnswer('');
    setFeedback('');
    setAnsweredCorrectly([]);
  };

  const checkAnswer = () => {
    const currentRiddle = riddles[currentRiddleIndex];
    const normalizedAnswer = userAnswer.trim().toLowerCase();
    const correctAnswer = currentRiddle.answer.toLowerCase();

    if (normalizedAnswer === correctAnswer) {
      setFeedback('correct');
      setScore(score + 1);
      setAnsweredCorrectly([...answeredCorrectly, currentRiddleIndex]);
      
      setTimeout(() => {
        moveToNextRiddle();
      }, 1500);
    } else {
      setFeedback('wrong');
      setTimeout(() => {
        setFeedback('');
      }, 1000);
    }
  };

  const skipRiddle = () => {
    setSkippedCount(skippedCount + 1);
    moveToNextRiddle();
  };

  const moveToNextRiddle = () => {
    setUserAnswer('');
    setFeedback('');
    
    if (currentRiddleIndex < riddles.length - 1) {
      setCurrentRiddleIndex(currentRiddleIndex + 1);
    } else {
      completeGame();
    }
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
        { round: 2, time: finalTime },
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
    setCurrentRiddleIndex(0);
    setUserAnswer('');
    setFeedback('');
    setScore(0);
    setSkippedCount(0);
    setShowConfetti(false);
    setAnsweredCorrectly([]);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && gameState === 'playing' && userAnswer.trim()) {
      checkAnswer();
    }
  };

  const goBack = () => {
    navigate('/game');
  };

  const currentRiddle = riddles[currentRiddleIndex];
  const progress = ((currentRiddleIndex + 1) / riddles.length) * 100;

  return (
    <div className="riddle-game">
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
      <header className="riddle-header">
        <button className="btn-back" onClick={goBack}>
          ← Back to Map
        </button>
        <h1 className="riddle-title">
          <span className="round-badge">ROUND 2</span>
          RIDDLE RUSH
        </h1>
        <div className="timer-display">
          <span className="timer-icon">⏱</span>
          <span className="timer-value">{formatTime(timer)}</span>
        </div>
      </header>

      <div className="riddle-content">
        {/* Ready State */}
        {gameState === 'ready' && (
          <div className="ready-screen">
            <div className="player-info">
              <div className="avatar">{user?.username?.charAt(0).toUpperCase()}</div>
              <h2 className="player-name">{user?.username}</h2>
              <p className="player-status">Ready to solve riddles?</p>
            </div>

            <div className="game-rules">
              <h3>🧠 How to Play</h3>
              <div className="rules-list">
                <div className="rule-item">
                  <span className="rule-icon">💡</span>
                  <p>Answer {riddles.length} riddles as fast as you can</p>
                </div>
                <div className="rule-item">
                  <span className="rule-icon">⏭️</span>
                  <p>Skip riddles if you're stuck (recorded)</p>
                </div>
                <div className="rule-item">
                  <span className="rule-icon">⚡</span>
                  <p>Type your answer and press Enter</p>
                </div>
                <div className="rule-item">
                  <span className="rule-icon">🏆</span>
                  <p>Complete all riddles to unlock Round 3</p>
                </div>
              </div>
            </div>

            <button className="btn-start" onClick={startGame}>
              <span>START RIDDLES</span>
              <span className="btn-icon">🚀</span>
            </button>
          </div>
        )}

        {/* Playing State */}
        {gameState === 'playing' && (
          <div className="playing-screen">
            {/* Progress Bar */}
            <div className="progress-section">
              <div className="progress-info">
                <span className="progress-text">Riddle {currentRiddleIndex + 1} of {riddles.length}</span>
                <span className="score-text">Correct: {score} | Skipped: {skippedCount}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            {/* Riddle Card */}
            <div className={`riddle-card ${feedback}`}>
              <div className="riddle-number">#{currentRiddleIndex + 1}</div>
              <div className="riddle-question">
                <span className="question-icon">🤔</span>
                <p>{currentRiddle.question}</p>
              </div>

              <div className="hint-box">
                <span className="hint-icon">💡</span>
                <p className="hint-text">{currentRiddle.hint}</p>
              </div>

              <div className="answer-section">
                <input
                  type="text"
                  className="answer-input"
                  placeholder="Type your answer here..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={handleKeyPress}
                  autoFocus
                />
                
                {feedback === 'correct' && (
                  <div className="feedback-message success">
                    <span className="feedback-icon">✅</span>
                    Correct! Moving to next riddle...
                  </div>
                )}
                
                {feedback === 'wrong' && (
                  <div className="feedback-message error">
                    <span className="feedback-icon">❌</span>
                    Not quite right, try again!
                  </div>
                )}
              </div>

              <div className="action-buttons">
                <button 
                  className="btn-submit" 
                  onClick={checkAnswer}
                  disabled={!userAnswer.trim() || feedback === 'correct'}
                >
                  Submit Answer
                </button>
                <button 
                  className="btn-skip" 
                  onClick={skipRiddle}
                  disabled={feedback === 'correct'}
                >
                  Skip →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Completed State */}
        {gameState === 'completed' && (
          <div className="completed-screen">
            <div className="completion-card">
              <div className="trophy-icon">🏆</div>
              <h2 className="completion-title">Riddles Completed!</h2>
              
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">Time</span>
                  <span className="stat-value">{formatTime(timer)}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Correct</span>
                  <span className="stat-value correct">{score}/{riddles.length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Skipped</span>
                  <span className="stat-value skipped">{skippedCount}</span>
                </div>
              </div>

              <div className="completion-message">
                <p className="message-text">
                  {score === riddles.length 
                    ? "🌟 Perfect Score! You're a riddle master!" 
                    : score >= riddles.length * 0.6
                    ? "🎉 Great job! You solved most riddles!"
                    : "💪 Good effort! Practice makes perfect!"}
                </p>
                <p className="next-hint">Round 3 is now unlocked!</p>
              </div>

              <div className="completion-actions">
                <button className="btn-continue" onClick={goBack}>
                  <span>CONTINUE TO MAP</span>
                  <span className="btn-icon">→</span>
                </button>
                <button className="btn-restart-alt" onClick={restartGame}>
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiddleGame;
