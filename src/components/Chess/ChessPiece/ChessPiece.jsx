import React from 'react';
import './ChessPiece.css'


const cellSize = 100;

const Piece = ({ color, piece, spriteRow = 1, spriteCol = 1 }) => {
  // Ruta de la imágen.
  const type_piece = `../../../../assets/pieces/${color}_${piece}.png`;

  // Calcula la posición del fondo en función de la fila y columna del cuadro deseado
  const backgroundPositionX = -(spriteCol - 1) * cellSize;
  const backgroundPositionY = -(spriteRow - 1) * cellSize;

  return (
    <div
      className={`piece ${piece}`}
      style={{
        backgroundImage: `url(${type_piece})`,
        backgroundPosition: `${backgroundPositionX}px ${backgroundPositionY}px`,
      }}
    />
  );
};

export default Piece;