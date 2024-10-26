import { Link } from "react-router-dom";
import './RoomBox.css'

const RoomBox = () => {
  return (
    <div className="room_box">
      <div className="room_info">
        <h3>RoomTitle</h3>
        <p>Player</p>
      </div>
      <Link to='/room' className="join_button">Unirse</Link>
    </div>
  );
}

export default RoomBox;
