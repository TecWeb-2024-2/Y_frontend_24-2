import './RoomPage.css'

const RoomPage = () => {
  return (
    <div className="room_div">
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
      <button className="startgame_button">Iniciar partida</button>
    </div>
  );
}

export default RoomPage;