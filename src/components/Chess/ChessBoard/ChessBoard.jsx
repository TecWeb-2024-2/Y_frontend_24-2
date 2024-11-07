import React, {useState} from 'react';
import ChessSquare from '../ChessSquare/ChessSquare';
import Piece from '../ChessPiece/ChessPiece';
import './ChessBoard.css'

const ChessBoard = () => {

  const [pieces, setPieces] = useState({});

  const addPiece = (color, piece, position) => {
    setPieces(prevPieces => ({
      ...prevPieces,
      [position]: {color, piece}
    }));
  };


  const renderSquare = () => {
    const squares = [];
    let key = 0;
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const col = String.fromCharCode(65 + x);
        const row = 9 - (y + 1);
        squares.push(<ChessSquare key={key} row={row} col={col} />)
        key++;
      }
    }
    return squares;
  }


  return (
    <div className="frame">
      <div className="end top">a b c d e f g h</div>
      <div className="end left">8 7 6 5 4 3 2 1</div>
      <section className='chessboard'>
        {renderSquare().map(square => (
          square
        ))}
      </section>
      <div className="end right">8 7 6 5 4 3 2 1</div>
      <div className="end bottom">a b c d e f g h</div>
    </div>
  ); 
}

export default ChessBoard;