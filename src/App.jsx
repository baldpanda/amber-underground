import { useState, useMemo } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import ResultsScreen from './components/ResultsScreen';
import questionsData from './data/questions.json';
import './App.css';

const QUESTIONS_PER_GAME = 10;

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'results'
  const [finalScore, setFinalScore] = useState(0);
  const [gameQuestions, setGameQuestions] = useState([]);

  const startGame = () => {
    const shuffled = shuffleArray(questionsData);
    const selected = shuffled.slice(0, QUESTIONS_PER_GAME);
    // Also shuffle the options for each question
    const questionsWithShuffledOptions = selected.map(q => ({
      ...q,
      options: shuffleArray(q.options)
    }));
    setGameQuestions(questionsWithShuffledOptions);
    setGameState('playing');
  };

  const endGame = (score) => {
    setFinalScore(score);
    setGameState('results');
  };

  const playAgain = () => {
    setFinalScore(0);
    startGame();
  };

  const goHome = () => {
    setFinalScore(0);
    setGameState('start');
  };

  return (
    <div className="app">
      <div className="app-background">
        <div className="bg-pattern"></div>
      </div>
      
      {gameState === 'start' && (
        <StartScreen onStart={startGame} />
      )}
      
      {gameState === 'playing' && (
        <GameScreen 
          questions={gameQuestions}
          onGameEnd={endGame}
        />
      )}
      
      {gameState === 'results' && (
        <ResultsScreen 
          score={finalScore}
          totalQuestions={QUESTIONS_PER_GAME}
          onPlayAgain={playAgain}
        />
      )}
    </div>
  );
}

export default App;
