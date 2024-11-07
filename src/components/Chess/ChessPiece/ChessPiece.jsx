import React from 'react';

const Piece = ({ color, piece }) => {
  const pieceImage = `/images/${color}_${piece}.png`;

  return (
    <img
      src={pieceImage}
      alt={`${color} ${piece}`}
      className="piece"
      draggable="false"
    />
  );
};

export default Piece;
