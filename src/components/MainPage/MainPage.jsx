import { Link } from 'react-router-dom';
import './MainPage.css'

const MainPage = () => {
  return (
    <div className='mainpage_div'>
      <h1 style={{ maxWidth: '10em' }}>¿Preparado para un intenso combate?</h1>

      <div className='buttons'>
        <button className='button'>Salas de juego</button>
        <button className='button'>Registrarse</button>
        <Link to='/login'><button className='button'>
            Iniciar sesión
          </button>
        </Link>
      </div>
    </div>
  );
}

export default MainPage;