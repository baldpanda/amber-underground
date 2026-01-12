import React from 'react';

const ResultsScreen = ({ score, totalQuestions, onPlayAgain }) => {
  const maxScore = totalQuestions * 100;
  const percentage = Math.round((score / maxScore) * 100);
  
  const getMessage = () => {
    if (percentage === 100) return { title: "Perfect Journey!", subtitle: "You're a true Tube expert!" };
    if (percentage >= 80) return { title: "Excellent!", subtitle: "You really know your way around!" };
    if (percentage >= 60) return { title: "Good Going!", subtitle: "You've got solid Tube knowledge!" };
    if (percentage >= 40) return { title: "Not Bad!", subtitle: "A few more trips and you'll be an expert!" };
    return { title: "Mind the Gap!", subtitle: "Time to explore the Underground more!" };
  };

  const { title, subtitle } = getMessage();

  const getRank = () => {
    if (percentage === 100) return "Tube Master";
    if (percentage >= 80) return "Station Manager";
    if (percentage >= 60) return "Regular Commuter";
    if (percentage >= 40) return "Tourist";
    return "Lost Passenger";
  };

  return (
    <div className="results-screen">
      <div className="results-header">
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>

      <div className="score-circle">
        <svg viewBox="0 0 100 100" className="score-ring-svg">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="6"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#DC241F"
            strokeWidth="6"
            strokeDasharray={`${percentage * 2.83} 283`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className="score-progress"
          />
        </svg>
        <div className="score-content">
          <div className="final-score">{score}</div>
          <div className="score-out-of">out of {maxScore}</div>
        </div>
      </div>

      <div className="rank-badge">
        <span className="rank-icon">🎖️</span>
        <span className="rank-text">{getRank()}</span>
      </div>

      <div className="stats-row">
        <div className="stat">
          <div className="stat-value">{Math.round(score / 100)}</div>
          <div className="stat-label">Correct</div>
        </div>
        <div className="stat">
          <div className="stat-value">{totalQuestions - Math.round(score / 100)}</div>
          <div className="stat-label">Incorrect</div>
        </div>
        <div className="stat">
          <div className="stat-value">{percentage}%</div>
          <div className="stat-label">Accuracy</div>
        </div>
      </div>

      <button className="play-again-button" onClick={onPlayAgain}>
        <span>🚇</span>
        <span>Take Another Journey</span>
      </button>

      <div className="decorative-lines">
        <div className="deco-line bakerloo"></div>
        <div className="deco-line central"></div>
        <div className="deco-line victoria"></div>
        <div className="deco-line northern"></div>
      </div>
    </div>
  );
};

export default ResultsScreen;

