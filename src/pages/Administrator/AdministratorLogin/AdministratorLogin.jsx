import { useContext, useEffect, useState } from "react";
import { PathsContext, SessionContext } from "../../../App";
import axios from "axios";
import { AuthContext } from "../../../../auth/AuthContext";


const AdministratorLogin = () => {
  const {
    adminPanel,
    backendURL
  } = useContext(PathsContext);
  const { setUserConnected } = useContext(SessionContext);
  const {
    token, 
    setToken,
    logout
  } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Cerrar sesión al entrar al login
  useEffect(() => {
    logout();
    localStorage.removeItem("player_id");
    localStorage.removeItem("admin_id");
    setUserConnected(false);
  }, [])

  
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Apretaste el form");

    try {
      const response = await axios.post(`${backendURL}/administrators/login`, {
        email,
        password
      });
      
      // Si el login fue exitoso
      if (response.status === 200) {
        setUserConnected(true);   // Cambiamos userConnected a true en el contexto
        
        console.log("bloque then")
        
        const access_token = response.data.access_token
        setToken(access_token);
        
        const admin_id = response.data.admin_id; // Obtener el player_id de la respuesta
        localStorage.setItem("admin_id", admin_id); // Guarda player_id en localStorage
        window.location.href = adminPanel; // Redirigimos a panel
      }

      console.log(response)

    } catch (error) {
      console.log("Error al iniciar sesión:", error);
    }
  }

  return (
    <>
      <h1>Login Administrator</h1>
      <p>Por favor ingrese credenciales</p>

      <form onSubmit={handleSubmit}>
        <fieldset className="">
          <input
            type="email"
            name='email'
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </fieldset>

        <fieldset className="">
          <input
            type="password"
            name='password'
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </fieldset>

        <button type="submit">Login</button>
      </form>
    </>
  )
}

export default AdministratorLogin;