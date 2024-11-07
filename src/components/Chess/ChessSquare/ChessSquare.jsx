import './ChessSquare.css'

const ChessSquare = ({row, col}) => {
    return (
      <div className={`board_square col-${col} row-${row}`}>
        {col}x{row}
      </div>
    );
}

export default ChessSquare;