import './ChessBoard.css'

const ChessBoard = () => {

  const getSquares = () => {
    let squares = [];
    let key = 0;
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        squares.push(<div className='board_square' key={key} style={{
          backgroundColor: (i % 2 == 0) ? ((j % 2 == 0) ? '#c2cbd0' : '#00111f') : ((j % 2 == 0) ? '#00111f' : '#c2cbd0')
        }}></div>);
        key++;
      }
    }
    return squares;
  }

  return (
    <section className='chessboard'>
      {getSquares().map(square => (
        square
      ))}
    </section>
  );
}

export default ChessBoard;