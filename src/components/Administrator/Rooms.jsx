import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { PathsContext } from "../../App";

const Rooms = () => {
  const {
    backendURL
  } = useContext(PathsContext);

  const token = localStorage.getItem('token');
  const request_config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    async function setAPIRooms() {
      const response = await axios.get(`${backendURL}/rooms`, request_config);
      setRooms(response.data);
      setLoading(false);
    }
    setAPIRooms();
  }, [])


  if (loading) {
    return (
      <p>Cargando...</p>
    )
  }

  return (
    rooms.length == 0 ? (
      <p>No hay salas</p>
    ) : (
      <table>
        <thead>
          <tr>
            <th>Sala</th>
            <th>ID Jugador 1</th>
            <th>ID Jugador 2</th>
          </tr>
        </thead>

        <tbody>
          { rooms.map((room, idx) => (
            <tr key={idx}>
              <td>{room.title}</td>
              <td>{room.player1_id ? room.player1_id : '-'}</td>
              <td>{room.player2_id ? room.player2_id : '-'}</td>
            </tr>
          )) }
        </tbody>
      </table>
    )
  );
}

export default Rooms;