import { Link } from "react-router-dom";
import './RoomBox.css'

const RoomBox = () => {
  return (
    <article className="room_box">
      <header className="room_info">
        <h3>RoomTitle</h3>
        <p>Player</p>
      </header>
      <Link to='/room' className="join_button">Unirse</Link>
    </article>
  );
}

export default RoomBox;
