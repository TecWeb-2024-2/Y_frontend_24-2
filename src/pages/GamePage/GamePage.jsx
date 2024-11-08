import ChessBoard from '../../components/Chess/ChessBoard/ChessBoard';
import './GamePage.css'

const GamePage = () => {
  return (
    <section className='gamepage_div'>
      <p>Time</p>
      <div id='user_enemy' className='user_div'>Enemy</div>
      <ChessBoard />
      <div id='user_you' className='user_div'>You</div>
    </section>
  );
}

export default GamePage;