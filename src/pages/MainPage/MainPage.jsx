import { SessionContext } from '../../App';
import RoomModal from '../../components/Rooms/RoomModal';
import './MainPage.css'
import { useContext, useState } from 'react';
import FlipCard from '../../components/FlipCard/FlipCard';
import pieces_description from '../../PiecesDescription';

const MainPage = () => {
  const {
    userConnected,
    openRegisterModal,
    openLoginModal,
  } = useContext(SessionContext)

  const [isRoomOpen, setRoomOpen] = useState(false);

  const openRoomModal = () => {
    setRoomOpen(true);
  };

  const closeRoomModal = () => setRoomOpen(false);

  return (
    <>
      <div className='container-mainpage'>
        <div className='initial-block'>
          <h1 style={{ maxWidth: '10em' }}>¿Preparado para un intenso combate?</h1>

          <div className='buttons'>
            { !userConnected ? (
              <>
                <button className='button' onClick={openRegisterModal}>Registrarse</button>
                <button className='button' onClick={openLoginModal}>Iniciar sesión</button>
              </>
              ) :
              <>
                <button className='button' onClick={openRoomModal}>Salas de juego</button>
              </>
            }
          </div>
        </div>

        <div className='principal-block'>
          <aside>
            <h2>Barra lateral izquierda</h2>
            <h1>¿Eres nuevo?</h1>
            <h2>¡¡Presta atención a nuestros consejos!!</h2>
          </aside>

          {/* <h1> ¡¡Conoce a tus piezas!! </h1> */}

          <div className='grid-card'>
            {pieces_description.map((piece, index) => (
              <FlipCard key={index} piece={piece} /> 
              ))}
          </div>
        </div>

      </div>

      <RoomModal isOpen={isRoomOpen} closeModal={closeRoomModal} />
    </>
  );
}

export default MainPage;