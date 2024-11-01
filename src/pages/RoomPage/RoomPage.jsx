import { Link } from 'react-router-dom';
import './RoomPage.css'

const RoomPage = () => {
  return (
    <section className="room_div">
      <table className="users_table">
        <tr>
          <td>Usuario 1</td>
          <td>Usuario 1 Info</td>
        </tr>
        <tr>
          <td>Usuario 2</td>
          <td>Usuario 2 Info</td>
        </tr>
      </table>
      <Link to='/game' className="startgame_button">
        Iniciar partida
      </Link>
    </section>
  );
}

export default RoomPage;