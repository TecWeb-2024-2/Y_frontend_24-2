import { Link, useNavigate } from "react-router-dom";
import './RoomBox.css'
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { PathsContext } from "../../App";

const RoomBox = ({ room_data }) => {
  const {
    backendURL
  } = useContext(PathsContext);

  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const [player1Loaded, setPlayer1Loaded] = useState(false);
  const [player2Loaded, setPlayer2Loaded] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const current_player_id = localStorage.getItem('player_id');
  const request_config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  async function joinRoom() {
    try {
      setButtonDisabled(true);
      axios.put(`${backendURL}/rooms/${room_data.id}`, { 'player2_id': current_player_id }, request_config)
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
    if ( !(player1Loaded && player2Loaded) ) {
      try {

        if ( !room_data.player1_id ) {
          setPlayer1(null);
          setPlayer1Loaded(true);
        }
        else {
          axios.get(`${backendURL}/players/${room_data.player1_id}`, request_config)
            .then( response => {
              if (response.status === 200) {
                setPlayer1(response.data);
              }
              setPlayer1Loaded(true);
            })
        }

        if ( !room_data.player2_id ) {
          setPlayer2(null);
          setPlayer2Loaded(true);
        }
        else {
          axios.get(`${backendURL}/players/${room_data.player2_id}`, request_config)
            .then( response => {
              if (response.status === 200) {
                setPlayer2(response.data);
              }
              setPlayer2Loaded(true);
            })
        }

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
          { !(player1Loaded && player2Loaded) ? 'Cargando jugadores...' :
            ['Jugadores:', <br/>, `${player1 ? player1.name : '-'} / ${player2 ? player2.name : '-'}`]
          }
        </p>
      </header>
      <button className="join_button" onClick={joinRoom} disabled={buttonDisabled || (player1 && player2) || !(player1Loaded && player2Loaded)}>Unirse</button>
    </article>
  );
}

export default RoomBox;
