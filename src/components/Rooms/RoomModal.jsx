import RoomBox from './RoomBox';
import './RoomModal.css'

const RoomModal = ({ isOpen, closeModal }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className={`wrapper`} id="rooms">
        <button className="close-button" onClick={closeModal}>X</button>
        <div className="rooms_box">
          <RoomBox />
        </div>
      </div>
    </div>
  );
};
  
export default RoomModal;