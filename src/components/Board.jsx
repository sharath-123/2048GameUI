import React from 'react';
import Tile from './Tile';

export default function Board({ board, size }) {
  return (
    <div 
      className="board" 
      style={{ '--size': size }}
    >
      {board.flat().map((value, index) => (
        <Tile key={index} value={value} />
      ))}
    </div>
  );
}