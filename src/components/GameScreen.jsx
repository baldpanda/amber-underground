import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import TubeMap from './TubeMap';
import ScoreDisplay from './ScoreDisplay';

const GameScreen = ({ questions, onGameEnd }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleAnswer = (answer) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    const correct = answer === currentQuestion.answer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 100);
    }
    
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex + 1 >= totalQuestions) {
      onGameEnd(score + (isCorrect ? 100 : 0));
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
    }
  };

  // Recalculate score for final display
  const displayScore = showResult && isCorrect ? score : score;

  return (
    <div className="game-screen">
      <div className="game-header">
        <ScoreDisplay score={displayScore} />
        <div className="progress">
          <span className="progress-text">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </span>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="game-content">
        <div className="map-section">
          <TubeMap 
            highlightedAnswer={currentQuestion.answer}
            isCorrect={isCorrect}
            showHighlight={showResult}
          />
        </div>

        <div className="question-section">
          <QuestionCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            selectedAnswer={selectedAnswer}
            showResult={showResult}
          />
          
          {showResult && (
            <div className={`result-feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="result-icon">
                {isCorrect ? '✓' : '✗'}
              </div>
              <div className="result-text">
                {isCorrect ? 'Brilliant!' : `It was ${currentQuestion.answer}`}
              </div>
              <button className="next-button" onClick={handleNext}>
                {currentQuestionIndex + 1 >= totalQuestions ? 'See Results' : 'Next Question'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameScreen;

