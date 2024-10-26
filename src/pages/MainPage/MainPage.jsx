import { Link } from 'react-router-dom';
import './MainPage.css';
import Logo from '../../../assets/Logo.jpg';  // Importa la imagen
import { SessionContext } from '../../App';
import GridCards from '../../components/Landing/GridCards';
import { useContext, useState } from 'react';
import RoomModal from '../../components/Rooms/RoomModal';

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
    <div className='mainpage_container'>
      <div className='mainpage_content'>
        {/* Sección del título y párrafo */}
        <div className='text_section'>
          <h1>Y, ¿por qué no <br></br>darle vida?</h1>
          <p>
            "¡Creo que mi pieza se mueve... por su cuenta!" <br /><br /> 
            Juega al nuevo <b>AkingDrez: Strategy & Combat</b>, donde las piezas son más que solo eso.
            Planea tu estrategia, lucha en batallas individuales ¡y vence al ejército enemigo!
          </p>
          {/* Botones */}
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

        {/* Imagen a la derecha */}
        <div className='image_section'>
          <img src={Logo} alt='Logo' className='logo_image'/>
        </div>
      </div>

      {/* Sección de 4 cuadros */}
      <div className='four_squares'>
        <div className='square'>
          <h1>Planea</h1>
          <p>Sigue las reglas del ajedrez clásico, donde cada pieza mantiene su movimiento y ataque original.</p>
        </div>
        <div className='square'>
          <h1>Lucha</h1>
          <p>En lugar de eliminar directamente a una pieza, ¡esta se resiste! Comienza una batalla 1v1 por turnos.</p>
        </div>
        <div className='square'>
          <h1>Descubre</h1>
          <p>Ataca, aumenta tu defensa, disminuye la del enemigo y lanza tus habilidades. ¡Hasta un peón puede vencer al rey!</p>
        </div>
        <div className='square'>
          <h1>Sorprende</h1>
          <p>¿Estás en problemas? Nada que un as bajo la manga no pueda resolver. Utiliza tu habilidad única y vence en 1v1.</p>
        </div>
      </div>

      <RoomModal isOpen={isRoomOpen} closeModal={closeRoomModal} />
      
      <div>
        <GridCards />
      </div>

    </div>
  );
}

export default MainPage;