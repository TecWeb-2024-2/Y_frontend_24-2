import RoomBox from './RoomBox';
import './RoomModal.css'

const RoomModal = ({ isOpen, closeModal }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <section className="wrapper" id="rooms">
        <button className="close-button" onClick={closeModal}>X</button>
        <section className="rooms_box">
          <RoomBox />
        </section>
      </section>
    </div>
  );
};
  
export default RoomModal;