import ChessBoard from '../../components/ChessBoard/ChessBoard';
import './GamePage.css'

const GamePage = () => {
  return (
    <div className='gamepage_div'>
      <p>Time</p>
      <div id='user_enemy' className='user_div'>Enemy</div>
      <ChessBoard />
      <div id='user_you' className='user_div'>You</div>
    </div>
  );
}

export default GamePage;