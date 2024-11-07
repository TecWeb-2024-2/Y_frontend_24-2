import axios from 'axios';
import RoomBox from './RoomBox';
import './RoomModal.css'
import { useNavigate } from 'react-router-dom';

const RoomModal = ({ isOpen, closeModal }) => {
  if (!isOpen) return null;

  const navigate = useNavigate();

  async function create_room() {
    try {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/rooms`, { 'player1_id': 1 })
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

  return (
    <div className="modal-overlay">
      <section className="wrapper" id="rooms">
        <button className='button create_room_button' onClick={create_room}>Crear sala</button>
        <button className="close-button" onClick={closeModal}>X</button>
        <section className="rooms_box">
          <RoomBox />
        </section>
      </section>
    </div>
  );
};
  
export default RoomModal;