import { useContext, useEffect } from 'react';
import ChessBoard from '../../components/Chess/ChessBoard/ChessBoard';
import './GamePage.css'
import { DisplayNavContext, PathsContext } from '../../App';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const GamePage = () => {
  const {
    setDisplayNavbar
  } = useContext(DisplayNavContext);
  const {
    backendURL,
    mainPagePath
  } = useContext(PathsContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const request_config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };


  function surrender() {
    if (!confirm('¿Realmente quieres rendirte?')) return;

    /* 
    Procesar lógica para rendirse aqui.
    De momento, solo elimina la sala (eliminando en cascada lo demás)
    y envia a la landing
    */
    const button = document.getElementById('surrender_button');
    button.disabled = true;
    
    try {
      axios.get(`${backendURL}/boards/${id}`, request_config)
        .then( board_response => {
          if (board_response.status === 200) {
            axios.get(`${backendURL}/sessions/${board_response.data.session_id}`, request_config)
              .then( session_response => {
                if (session_response.status === 200) {
                  axios.get(`${backendURL}/rooms/${session_response.data.room_id}`, request_config)
                    .then( room_response => {
                      if (room_response.status === 200) {
                        axios.delete(`${backendURL}/rooms/${room_response.data.id}`, request_config)
                          .then( response => {
                            if ( response.status == 204 ) {
                              setDisplayNavbar(true);
                              navigate(mainPagePath);
                            }
                          })
                          .catch(error => {
                            console.log(error);
                            button.disabled = false;
                          })
                      }
                    })
                    .catch(error => {
                      console.log(error);
                      button.disabled = false;
                    })
                }
              })
              .catch(error => {
                console.log(error);
                button.disabled = false;
              })
          }
        })
        .catch(error => {
          console.log(error);
          button.disabled = false;
        })
    }
    catch(error) {
      console.log(error);
      button.disabled = false;
    }
  }


  useEffect(() => {
    setDisplayNavbar(false);
  }, [])

  return (
    <section className='gamepage_div'>
      <button id='surrender_button' className='room_exit_button' onClick={surrender}>Rendirse</button>
      <p>Time</p>
      <div id='user_enemy' className='user_div'>Enemy</div>
      <ChessBoard />
      <div id='user_you' className='user_div'>You</div>
    </section>
  );
}

export default GamePage;