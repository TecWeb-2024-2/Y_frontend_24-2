import axios from 'axios';
import RoomBox from './RoomBox';
import './RoomModal.css'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const RoomModal = ({ isOpen, closeModal }) => {
  if (!isOpen) return null;

  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const current_player_id = localStorage.getItem('player_id');
  const request_config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const [rooms, setRooms] = useState([]);
  const [roomsLoaded, setRoomsLoaded] = useState(false);
  const [roomTitle, setRoomTitle] = useState('');

  async function create_room() {
    try {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/rooms`, {
          'title': roomTitle !== '' ? roomTitle : undefined,
          'player1_id': 1 
        }, request_config)
        .then( response => {
          console.log(response.data);
          console.log(response.status);
          if (response.status === 201) {
            navigate(`/rooms/${response.data.id}`);
          }
        });
    }
    catch (error) {
      console.log('Error al crear Room:', error);
    }
  }

  useEffect(() => {
    if ( !roomsLoaded ) {
      try {
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/rooms`, request_config)
          .then( response => {
            if (response.status === 200) {
              console.log(response.data);
              console.log(response.data[0].title);
              setRooms(response.data)
              setRoomsLoaded(true);
            }
          })
          .catch(error => {
            console.log('Error en request al obtener Rooms:', error);
          });
      }
      catch (error) {
        console.log('Error al obtener Rooms:', error);
      }
    }
  }, []);

  return (
    <div className="modal-overlay">
      <section className="wrapper" id="rooms">
        <section className='wrapper_header'>
          <div className='create_room'>
            <input type='text' placeholder='Titulo de Sala' value={roomTitle} onChange={(e) => setRoomTitle(e.target.value)} />
            <button className='button create_room_button' onClick={create_room}>Crear sala</button>
          </div>
          <button id='rooms_close_button' className="close-button" onClick={closeModal}>X</button>
        </section>
        <section className="rooms_box">
          { !roomsLoaded ? ( <h1 className='rooms_message'>Cargando salas...</h1> ) :
            rooms.length !== 0 ? rooms.map( room_data => (
              <RoomBox key={room_data.id} room_data={room_data} />
            )) : (
              <h1 className='rooms_message'>No hay salas</h1>
            )
          }
        </section>
      </section>
    </div>
  );
};
  
export default RoomModal;