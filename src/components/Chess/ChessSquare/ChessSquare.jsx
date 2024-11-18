import React from 'react';
import './ChessSquare.css';

const ChessSquare = ({ row, col, isHighlighted, onClick, children }) => {
  const squareColor = (row + col) % 2 === 0 ? 'light' : 'dark'; // Alternar colores
  const highlightClass = isHighlighted ? 'highlighted' : '';

  return (
    <div
      className={`chess-square ${squareColor} ${highlightClass}`}
      onClick={() => onClick(row, col)}
    >
      {children}
    </div>
  );
};

export default ChessSquare;
