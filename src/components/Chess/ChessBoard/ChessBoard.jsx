import React, {useState, useEffect} from 'react';
import ChessSquare from '../ChessSquare/ChessSquare';
import Piece from '../ChessPiece/ChessPiece';
import initialLocations from '../../../data/initialLocations.json';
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

  // Inicializar el tablero con piezas al montar el componente
  useEffect(() => {
    initialLocations.forEach(([color, piece, position]) => {
      // Convierte el color a "white" o "black" según el valor en el JSON
      const fullColor = color === 'w' ? 'white' : 'black';
      addPiece(fullColor, piece, position);
    });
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