import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { PathsContext } from "../../App";

const Players = () => {
  const {
    backendURL
  } = useContext(PathsContext);

  const token = localStorage.getItem('token');
  const request_config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    async function setAPIPlayers() {
      const response = await axios.get(`${backendURL}/players`, request_config);
      setPlayers(response.data);
      setLoading(false);
    }
    setAPIPlayers();
  }, [])


  if (loading) {
    return (
      <p>Cargando...</p>
    )
  }

  return (
    players.length == 0 ? (
      <p>No hay jugadores</p>
    ) : (
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          { players.map((player, idx) => (
            <tr key={idx}>
              <td>{player.id}</td>
              <td>{player.name}</td>
              <td>{player.email}</td>
            </tr>
          )) }
        </tbody>
      </table>
    )
  );
}

export default Players;