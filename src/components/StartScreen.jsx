import React from 'react';

const StartScreen = ({ onStart }) => {
  return (
    <div className="start-screen">
      <div className="roundel">
        <div className="roundel-ring"></div>
        <div className="roundel-bar">
          <span>TUBE</span>
          <span className="trivia-text">TRIVIA</span>
        </div>
      </div>
      
      <h1 className="game-title">Mind the Gap!</h1>
      <p className="game-description">
        Test your knowledge of the London Underground with fascinating facts 
        about stations and lines. Can you identify them all?
      </p>
      
      <div className="rules">
        <h3>How to Play</h3>
        <ul>
          <li>You'll be given 10 facts about the Tube</li>
          <li>Choose the correct station or line</li>
          <li>Score points for each correct answer</li>
          <li>Watch the map reveal the answer!</li>
        </ul>
      </div>

      <button className="start-button" onClick={onStart}>
        <span className="button-text">Start Journey</span>
        <span className="button-arrow">→</span>
      </button>

      <div className="footer-decoration">
        <div className="track-line"></div>
        <div className="train-icon">🚇</div>
        <div className="track-line"></div>
      </div>
    </div>
  );
};

export default StartScreen;

