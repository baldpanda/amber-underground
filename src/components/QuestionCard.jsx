import React from 'react';

const QuestionCard = ({ question, onAnswer, selectedAnswer, showResult }) => {
  const getOptionClass = (option) => {
    let className = 'option-button';
    
    if (showResult) {
      if (option === question.answer) {
        className += ' correct';
      } else if (option === selectedAnswer) {
        className += ' incorrect';
      } else {
        className += ' disabled';
      }
    } else if (option === selectedAnswer) {
      className += ' selected';
    }
    
    return className;
  };

  return (
    <div className="question-card">
      <div className="question-category">
        <span className={`category-badge ${question.category}`}>
          {question.category === 'station' ? '🚉 Station' : '🚇 Line'}
        </span>
      </div>
      
      <div className="question-text">
        <p>{question.fact}</p>
      </div>

      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={getOptionClass(option)}
            onClick={() => onAnswer(option)}
            disabled={showResult}
            style={{
              '--option-index': index,
              '--line-color': question.lineColor
            }}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;

