import React from 'react';

const ScoreDisplay = ({ score }) => {
  return (
    <div className="score-display">
      <div className="score-roundel">
        <div className="score-ring"></div>
        <div className="score-value">{score}</div>
      </div>
      <span className="score-label">Points</span>
    </div>
  );
};

export default ScoreDisplay;

