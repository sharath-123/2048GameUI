import React, { useEffect, useState, useCallback } from 'react';
import Board from './components/Board';
import Controls from './components/Controls';
import {
  generateEmptyBoard,
  addRandomTile,
  moveLeft,
  moveRight,
  moveUp,
  moveDown,
  hasMovesLeft,
  containsTarget
} from './utils/gameLogic';

const DEFAULT_SIZE = 4;
const TARGET = 2048;


export default function App() {
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [board, setBoard] = useState(() => initBoard(DEFAULT_SIZE));
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('best2048') || 0));
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);


  function initBoard(sz) {
    let b = generateEmptyBoard(sz);
    b = addRandomTile(b);
    b = addRandomTile(b);
    return b;
  }

  const restart = useCallback((newSize = size) => {
    setBoard(() => initBoard(newSize));
    setScore(0);
    setGameOver(false);
    setWon(false);
  }, [size]);


  useEffect(() => {
    // when size changes, restart
    restart(size);
  }, [size, restart]);


  useEffect(() => {
    const handleKey = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        handleMove(e.key);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });


  const handleMove = useCallback((key) => {
    if (gameOver || won) return;
    let result;
    if (key === 'ArrowLeft') result = moveLeft(board);
    if (key === 'ArrowRight') result = moveRight(board);
    if (key === 'ArrowUp') result = moveUp(board);
    if (key === 'ArrowDown') result = moveDown(board);
    if (!result) return;
    if (!result.moved) return; // no change
    let newBoard = addRandomTile(result.board);
    setBoard(newBoard);
    setScore(prev => {
      const s = prev + result.scoreGain;
      if (s > best) { setBest(s); localStorage.setItem('best2048', String(s)); }
      return s;
    });
    if (containsTarget(newBoard, TARGET)) {
      setWon(true);
    } else if (!hasMovesLeft(newBoard)) {
      setGameOver(true);
    }
  }, [board, gameOver, won, best]);
  return (
    <div className="app-root">
      <header>
        <h1>2048</h1>
        <div className="score-board">
          <div>Score<br /><strong>{score}</strong></div>
          <div>Best<br /><strong>{best}</strong></div>
        </div>
      </header>


      <Controls
        size={size}
        setSize={n => setSize(Number(n))}
        onRestart={() => restart()}
      />


      < Board board={board} />


      <div className="info-row">
        <button onClick={() => restart()}>Restart</button>
        <div className="status">
          {won && <span className="won">You reached {TARGET}! 🎉 </span>}
          {gameOver && <span className="lost">Game Over !!!! </span>}
        </div>
        <div className="hint">Use arrow keys to move. Merge tiles to reach {TARGET}.</div>
      </div>


      <footer>
        <small>Functional-style game logic · Modular components</small>
      </footer>
    </div >
  );
}


