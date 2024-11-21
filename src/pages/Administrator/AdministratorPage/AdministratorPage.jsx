import { useState } from 'react';
import '../AdministratorStyle.css'
import Players from '../../../components/Administrator/Players';

const AdministratorPage = () => {
  const [mainContent, setMainContent] = useState(true);
  const [displayJugadores, setDisplayJugadores] = useState(false);
  const [displaySalas, setDisplaySalas] = useState(false);

  const buttons = [
    (<button key={0} className='panel_button' onClick={() => clickButton(setDisplayJugadores)}>Jugadores</button>),
    (<button key={1} className='panel_button' onClick={() => clickButton(setDisplaySalas)}>Salas</button>)
  ]


  function clickButton(setDisplay) {
    setMainContent(false);
    setDisplay(true);
  }


  return (
    <article className='vertical_container'>
      { mainContent && 
        <>
          <h1>Panel de administrador</h1>

          <div className='panel'>
            {buttons.map((button) => (
              button
            ))}
          </div>
        </>
      }

      { displayJugadores && 
        <>
          <h1>Jugadores</h1>
          <Players/>
        </>
      }
    </article>
  );
}

export default AdministratorPage;