import React from 'react';
import './ChessSquare.css';

const ChessSquare = ({ row, col, isHighlighted, onClick, children }) => {
  const squareClass = `${(row + col) % 2 === 0 ? 'light' : 'dark'} ${
    isHighlighted ? 'highlighted' : ''
  }`;

  return (
    <div className={`chess-square ${squareClass}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default ChessSquare;
