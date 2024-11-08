import React from 'react';
import './ChessPiece.css'


const Piece = ({ color, piece, spriteRow = 1, spriteCol = 1 }) => {
  // Ruta de la imágen.
  const type_piece = `../../../../assets/pieces/${color}_${piece}.png`;

  return (
    <div
      className={`piece ${piece}_${color}`}
      style={{
        backgroundImage: `url(${type_piece})`,
      }}
    />
  );
};

export default Piece;