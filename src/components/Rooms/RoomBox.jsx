import { Link } from "react-router-dom";
import './RoomBox.css'
import { useEffect, useState } from "react";
import axios from "axios";

const RoomBox = ({ room_data }) => {
  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const [playersLoaded, setPlayersLoaded] = useState(false);

  useEffect(() => {
    if ( !playersLoaded ) {
      try {
        room_data.player1_id ? 
          axios.get(`${import.meta.env.VITE_BACKEND_URL}/players/${room_data.player1_id}`)
            .then( response => {
              if (response.status === 200) {
                setPlayer1(response.data);
              }
            })
          : setPlayer1(null);
        room_data.player2_id ?
          axios.get(`${import.meta.env.VITE_BACKEND_URL}/players/${room_data.player2_id}`)
            .then( response => {
              if (response.status === 200) {
                setPlayer2(response.data);
              }
            })
          : setPlayer2(null);
        setPlayersLoaded(true);
      }
      catch(error) {
        console.log('Error al obtener room players:', error);
      }
    }
  }, [])

  return (
    <article className="room_box">
      <header className="room_info">
        <h3>{room_data.title}</h3>
        <p>
          { !playersLoaded ? 'Cargando jugadores...' :
            `Jugadores: ${player1 ? player1.name : '-'} / ${player2 ? player2.name : '-'}`
          }
        </p>
      </header>
      <Link to={`/rooms/${room_data.id}`} className="join_button">Unirse</Link>
    </article>
  );
}

export default RoomBox;
