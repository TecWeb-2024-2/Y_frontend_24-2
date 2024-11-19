import React, { useState, useEffect } from 'react';
import ChessSquare from '../ChessSquare/ChessSquare';
import Piece from '../ChessPiece/ChessPiece';
import initialLocations from '../../../data/initialLocations.json';
import './ChessBoard.css';

const ChessBoard = () => {

  /*
  * ESTADOS
  */

  // Estado para manejar las piezas en el tablero
  const [board, setBoard] = useState(() => {
    const initialBoard = Array(8)
      .fill(null)
      .map(() => Array(8).fill(null));

    // Inicializar las piezas
    initialLocations.forEach(([color, piece, position]) => {
      const fullColor = color === 'w' ? 'white' : 'black';
      const row = 8 - parseInt(position[1], 10);                  // Convertir fila al índice
      const col = position[0].charCodeAt(0) - 'a'.charCodeAt(0);  // Convertir columna al índice
      initialBoard[row][col] = { 
        color: fullColor, 
        type: piece,
        isWhite: () => fullColor === 'white',
      };
    });

    return initialBoard;
  });
  const [highlightedSquares, setHighlightedSquares] = useState([]); // Estado para manejar las casillas resaltadas
  const [selectedSquare, setSelectedSquare] = useState(null);       // Estado para la casilla seleccionada
  const [movements, setMovements] = useState(0);                    // Conteo de movimientos
  const [stageTurn, setStageTurn] = useState(0);                    // Etapa del turno

  /*
  * VARIABLES
  */

  // ...

  /*
  * FUNCIONES
  */

  // Si es turno de las blancas
  const isWhiteTurn= () => {
    return movements % 2 == 0;
  }

  // Si es turno de las negras
  const isBlackTurn = () => {
    return movements % 2 != 0;
  }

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

  // Alternar el resaltado de una casilla
  const toggleHighlight = (row, col) => {
    const position = `${row}-${col}`;
    setHighlightedSquares((prev) =>
      prev.includes(position)
        ? prev.filter((p) => p !== position) // Eliminar si ya está resaltada
        : [...prev, position]                // Agregar si no está resaltada
    );
  };

  const handleSquareClick = (row, col) => {
    // ESTADO?
    const piece = getPiece(row, col); // Obtener la pieza en la casilla actual
    const columns = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  
    // Si ya hay una casilla seleccionada
    if (selectedSquare) {
      const { row: selectedRow, col: selectedCol } = selectedSquare;
  
      // Si se selecciona la misma casilla, deseleccionarla
      if (selectedRow === row && selectedCol === col) {
        console.log(`Casilla deseleccionada (${columns[col]}, ${Math.abs(8 - row)})`);
        setSelectedSquare(null);
        return;
      }
  
      // Si la casilla destino tiene una pieza enemiga, capturarla
      if (piece) {
        const isEnemyPiece = (isWhiteTurn() && !piece.isWhite()) || (isBlackTurn() && piece.isWhite());
        if (isEnemyPiece) {
          console.log(`Captura válida: (${columns[selectedCol]}, ${Math.abs(8 - selectedRow)}) -> (${columns[col]}, ${Math.abs(8 - row)})`);
          movePiece(selectedRow, selectedCol, row, col); // Reemplazar la pieza enemiga
          setMovements(movements + 1);                   // Incrementar después de mover
          setSelectedSquare(null);                       // Deseleccionar después de capturar
          return;
        } else {
          console.log(`Nueva pieza seleccionada (${columns[col]}, ${Math.abs(8 - row)}): ${piece.type} (${piece.color})`);
          setSelectedSquare({ row, col }); // Cambiar la selección a la nueva pieza
          return;
        }
      }
  
      // Si la casilla destino está vacía, mover la pieza seleccionada
      if (!piece) {
        console.log(`Movimiento válido: (${columns[selectedCol]}, ${Math.abs(8 - selectedRow)}) -> (${columns[col]}, ${Math.abs(8 - row)})`);
        movePiece(selectedRow, selectedCol, row, col); // Mover la pieza
        setMovements(movements + 1);                   // Incrementar después de mover
        setSelectedSquare(null);                       // Deseleccionar después de mover
        return;
      }
    }
  
    // Si no hay una casilla seleccionada, seleccionar la actual si contiene una pieza válida
    if (piece) {
      const isCorrectWhitePiece = isWhiteTurn() && piece.isWhite();
      const isCorrectBlackPiece = isBlackTurn() && !piece.isWhite();
      const isValidPiece = isCorrectWhitePiece || isCorrectBlackPiece;
  
      if (isValidPiece) {
        console.log(`Casilla seleccionada (${columns[col]}, ${Math.abs(8 - row)}): ${piece.type} (${piece.color})`);
        setSelectedSquare({ row, col });
      } else {
        console.log(
          `Casilla seleccionada (${columns[col]}, ${Math.abs(8 - row)}): Pieza inválida para el turno actual (${piece.color})`
        );
      }
    } else {
      console.log(`Casilla seleccionada (${columns[col]}, ${Math.abs(8 - row)}): Vacía`);
    }
  };
  
  

  // Renderizar una casilla
  const renderSquare = (row, col) => {
    const piece = getPiece(row, col);
    const isHighlighted = false;

    const isSelected = selectedSquare && selectedSquare.row === row && selectedSquare.col === col;
    const squareClass = (row + col) % 2 === 0 ? 'light' : 'dark';
    const selectedClass = isSelected ? 'selected' : '';
    return (
      <ChessSquare
        key={`${row}-${col}`}
        row={row}
        col={col}
        isHighlighted={isHighlighted}
        onClick={() => handleSquareClick(row, col)}   // Pasar el manejador
        className={`${squareClass} ${selectedClass}`} // Pasar clases para el color y la selección
      >
        {piece && (
          <Piece
            color={piece.color}
            piece={piece.type}
            row={row}
            col={col}
            spriteRow={1}
            spriteCol={1}
          />
        )}
      </ChessSquare>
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
