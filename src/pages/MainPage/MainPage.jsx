import { SessionContext } from '../../App';
import './MainPage.css'
import { useContext } from 'react';

const MainPage = () => {
  const {
    userConnected,
    openRegisterModal,
    openLoginModal,
  } = useContext(SessionContext)

  return (
    <div className='mainpage_div'>
      <h1 style={{ maxWidth: '10em' }}>¿Preparado para un intenso combate?</h1>

      <div className='buttons'>
        { !userConnected ? (
          <>
            <button className='button' onClick={openRegisterModal}>Registrarse</button>
            <button className='button' onClick={openLoginModal}>Iniciar sesión</button>
          </>
          ) :
          <>
            <button className='button'>Salas de juego</button>
          </>
        }
      </div>
    </div>
  );
}

export default MainPage;