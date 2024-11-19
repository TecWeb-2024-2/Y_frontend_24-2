import React from 'react';
import './ChessSquare.css';

const ChessSquare = ({ row, col, isHighlighted, onClick, className, children }) => {
  return (
    <div
      className={`chess-square ${className} ${isHighlighted ? 'highlighted' : ''}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default ChessSquare;
