import './ChessBoard.css'

const ChessBoard = () => {

  const getSquares = () => {
    let squares = [];
    let key = 0;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        squares.push(<div className='square' key={key}></div>);
        key++;
      }
    }
    return squares;
  }

  return (
    <div className='chessboard'>
      {getSquares().map(square => (
        square
      ))}
    </div>
  );
}

export default ChessBoard;