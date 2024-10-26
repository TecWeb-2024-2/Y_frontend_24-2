import './GridCards.css';
import FlipCard from '../FlipCard/FlipCard';
import pieces_description from '../../PiecesDescription';

const GridCards = () => {
  return (
    <>
      <div className='container-mainpage'>
        <div className='initial-block'>
          <h1 style={{ maxWidth: '10em' }}>¿Conoces a las piezas?</h1>
          <h1 style={{ maxWidth: '10em' }}>¡¡Aca te las enseñamos!!</h1>
        </div>

        <div className='principal-block'>
          <aside>
            <h2>Barra lateral izquierda</h2> <br/>
            <h1>¿Eres nuevo?</h1>
            <h2>¡¡Presta atención a nuestros consejos!!</h2>
          </aside>

          {/* <h1> ¡¡Conoce a tus piezas!! </h1> */}

          <div className='grid-card'>
            {pieces_description.map((piece, index) => (
              <FlipCard key={index} piece={piece[1]} piece_img_position={piece[0]} /> 
              ))}
          </div>
        </div>

      </div>
    </>
  );
}

export default GridCards;