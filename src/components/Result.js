import React from 'react';
import '../styles/Result.css';

const Result = ({ score, totalQuestions, onRestart, onLogout }) => {
  const percentage = (score / totalQuestions) * 100;

  let performanceText = "";
  if (percentage >= 90) {
    performanceText = "Outstanding! You're an expert!";
  } else if (percentage >= 70) {
    performanceText = "Great job! You're well-informed!";
  } else if (percentage >= 50) {
    performanceText = "Good effort! Keep learning!";
  } else {
    performanceText = "Keep practicing to improve your knowledge!";
  }

  return (
    <div className="screen result-screen active" id="resultScreen">
      <h2>Quiz Completed!</h2>
      <div className="score-display" id="finalScore">{score}/{totalQuestions}</div>
      <div className="score-text" id="scoreText">{performanceText}</div>
      <button className="btn btn-accent" id="restartQuiz" onClick={onRestart}>
        Restart Quiz
      </button>
      <button className="btn" id="logoutBtn" onClick={onLogout} style={{ marginTop: '10px' }}>
        Logout
      </button>
    </div>
  );
};

export default Result;
