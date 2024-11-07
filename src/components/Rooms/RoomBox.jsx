import { Link, useNavigate } from "react-router-dom";
import './RoomBox.css'
import { useEffect, useState } from "react";
import axios from "axios";

const RoomBox = ({ room_data }) => {
  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const [playersLoaded, setPlayersLoaded] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const navigate = useNavigate();

  async function joinRoom() {
    try {
      setButtonDisabled(true);
      axios.put(`${import.meta.env.VITE_BACKEND_URL}/rooms/${room_data.id}`, { 'player2_id': 3 })
        .then( response => {
          if ( response.status === 200 ) {
            navigate(`/rooms/${room_data.id}`);
          }
        })
        .catch( error => {
          console.log('Error al actualizar room player:', error);
          setButtonDisabled(false);
        })
    }
    catch(error) {
      console.log('Error al actualizar room player:', error);
      setButtonDisabled(false);
    }
  }

  useEffect(() => {
    if ( !playersLoaded ) {
      console.log("Setting rooms players");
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
            ['Jugadores:', <br/>, `${player1 ? player1.name : '-'} / ${player2 ? player2.name : '-'}`]
          }
        </p>
      </header>
      <button className="join_button" onClick={joinRoom} disabled={buttonDisabled || (player1 && player2)}>Unirse</button>
    </article>
  );
}

export default RoomBox;
