import React, {useState, useEffect} from 'react';
import ChessSquare from '../ChessSquare/ChessSquare';
import Piece from '../ChessPiece/ChessPiece';
import './ChessBoard.css'

const ChessBoard = () => {
  const [pieces, setPieces] = useState({});
  const [board, setBoard] = useState(true);

  const addPiece = (color, piece, position) => {
    setPieces(prevPieces => ({
      ...prevPieces,
      [position]: { color, piece }
    }));
  };

  const renderSquare = (row, col) => {
    const position = `${col}${row}`;
    const piece = pieces[position];
    const invertArray = ['e', 'f', 'g', 'h'];
    let rotationYDeg = 0;
    invertArray.includes(col) ? rotationYDeg = 180 : rotationYDeg = 0;

    return (
      <div key={position} className={`board_square col-${col} row-${row}`} style={{ transform: `rotateY(${rotationYDeg}deg)` }}>        
      {/* <ChessSquare row={row} col={col} /> */}
        {piece && 
        <Piece 
          color={piece.color} 
          piece={piece.piece} 
          spriteRow={1}
          spriteCol={1}
        />}
      </div>
    );
  };

  const renderBoard = () => {
    const rows = [8, 7, 6, 5, 4, 3, 2, 1];
    const columns = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    return rows.flatMap(row =>
      columns.map(col => renderSquare(row, col))
    );
  };

  // Inicializar el tablero con algunas piezas al montar el componente
  useEffect((board) => {
    // WHITE PIECES.
    addPiece("white", "knight", "b8");
    addPiece("white", "knight", "g8");
    addPiece("white", "rook", "a8");
    addPiece("white", "rook", "h8");
    addPiece("white", "bishop", "c8");
    addPiece("white", "bishop", "f8");
    addPiece("white", "king", "e8");
    addPiece("white", "queen", "d8");
    addPiece("white", "pawn", "a7");
    addPiece("white", "pawn", "b7");
    addPiece("white", "pawn", "c7");
    addPiece("white", "pawn", "d7");
    addPiece("white", "pawn", "e7");
    addPiece("white", "pawn", "f7");
    addPiece("white", "pawn", "g7");
    addPiece("white", "pawn", "h7");
    // BLACK PIECES.
    addPiece("black", "knight", "b1");
    addPiece("black", "knight", "g1");
    addPiece("black", "rook", "a1");
    addPiece("black", "rook", "h1");
    addPiece("black", "bishop", "c1");
    addPiece("black", "bishop", "f1");
    addPiece("black", "king", "e1");
    addPiece("black", "queen", "d1");
    addPiece("black", "pawn", "a2");
    addPiece("black", "pawn", "b2");
    addPiece("black", "pawn", "c2");
    addPiece("black", "pawn", "d2");
    addPiece("black", "pawn", "e2");
    addPiece("black", "pawn", "f2");
    addPiece("black", "pawn", "g2");
    addPiece("black", "pawn", "h2");
  }, []);

  return (
    <div className="frame">
      <div className="end top">a b c d e f g h</div>
      <div className="end left">8 7 6 5 4 3 2 1</div>
      <section className='chessboard'>
        {renderBoard()}
      </section>
      <div className="end right">8 7 6 5 4 3 2 1</div>
      <div className="end bottom">a b c d e f g h</div>
    </div>
  ); 
}

export default ChessBoard;