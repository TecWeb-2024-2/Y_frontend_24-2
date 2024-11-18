import React, { useState, useEffect } from 'react';
import ChessSquare from '../ChessSquare/ChessSquare';
import Piece from '../ChessPiece/ChessPiece';
import initialLocations from '../../../data/initialLocations.json';
import './ChessBoard.css';

const ChessBoard = () => {
  // Estado para manejar las piezas en el tablero
  const [board, setBoard] = useState(() => {
    const initialBoard = Array(8)
      .fill(null)
      .map(() => Array(8).fill(null)); // Tablero vacío

    // Inicializar las piezas
    initialLocations.forEach(([color, piece, position]) => {
      const fullColor = color === 'w' ? 'white' : 'black';
      const row = 8 - parseInt(position[1], 10);                  // Convertir fila al índice
      const col = position[0].charCodeAt(0) - 'a'.charCodeAt(0);  // Convertir columna al índice
      initialBoard[row][col] = { color: fullColor, type: piece }; // Asignar pieza
    });

    return initialBoard;
  });

  // Saber si una casilla está vacía
  const isEmpty = (row, col) => {
    return !board[row][col];
  };

  // Obtener una pieza de una casilla
  const getPiece = (row, col) => {
    return board[row][col];
  };

  // Mover una pieza en el tablero
  const movePiece = (fromRow, fromCol, toRow, toCol) => {
    setBoard((prevBoard) => {
      const newBoard = prevBoard.map((row) => [...row]);   // Crear copia profunda del tablero
      newBoard[toRow][toCol] = newBoard[fromRow][fromCol]; // Mover la pieza
      newBoard[fromRow][fromCol] = null;                   // Vaciar la casilla de origen
      return newBoard;
    });
  };

  // Renderizar una casilla
const renderSquare = (row, col) => {
  const piece = getPiece(row, col);
  const isHighlighted = false; // Cambiar esto según la lógica del juego

  return (
    // <div className='board_square'>
      <ChessSquare
        key={`${row}-${col}`}
        row={row}
        col={col}
        isHighlighted={isHighlighted}
        onClick={(row, col) => console.log(`Casilla clickeada: ${row}, ${col}`)}
      >
        {piece && (
          <Piece
            color={piece.color}
            piece={piece.type}
            spriteRow={1}
            spriteCol={1}
          />
        )}
      </ChessSquare>
    // </div>
  );
};


  // Renderizar el tablero completo
  const renderBoard = () => {
    return board.map((row, rowIndex) =>
      row.map((_, colIndex) => renderSquare(rowIndex, colIndex))
    );
  };

  return (
    <div className="frame">
      <div className="end top">a b c d e f g h</div>
      <div className="end left">8 7 6 5 4 3 2 1</div>
      <section className="chessboard">{renderBoard()}</section>
      <div className="end right">8 7 6 5 4 3 2 1</div>
      <div className="end bottom">a b c d e f g h</div>
    </div>
  );
};

export default ChessBoard;
