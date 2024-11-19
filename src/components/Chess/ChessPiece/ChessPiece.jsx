import React from 'react';
import './ChessPiece.css'


const Piece = ({ color, piece, row, col, spriteRow = 1, spriteCol = 1 }) => {
  
  /*
  * VARIABLES
  */

  const type_piece = `../../../../pieces/${color}_${piece}.png`;

  /*
  * FUNCIONES
  */

  // ...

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