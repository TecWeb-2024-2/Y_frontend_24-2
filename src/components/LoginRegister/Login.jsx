import { useEffect, useState } from "react";
import React from "react";
import './LoginRegister.css'
import { FaUser, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();           // Manejamos de mejor manera la navegación
    const [action, setAction] = useState('');

    const registerLink = (e) => {
      e.preventDefault();
      navigate('/register');                     // Navegamos a la ruta de login programáticamente
    }

    return (
      <div className={`wrapper${action}`} id="login">
        <div className="form-box login">
          <form action="">
          <h1>Login</h1>
            <div className="input-box">
              <input type="text" placeholder="Username" required/>
              <FaUser className="icon"/>
            </div>

            <div className="input-box">
              <input type="password" placeholder="Password" required></input>
              <FaLock className="icon"/>
            </div>

            <div className="remember-forgot">
              <label><input type="checkbox">
              </input>Remember me</label> <a href="#">Forgot password?</a>
            </div>

                
            <button type="submit">Login</button>

            <div className="register-link">
              <p>Don't have an account? 
              <a href="#" onClick={registerLink} >Register</a></p>
            </div>
          </form>
        </div>
      </div>
    );
}

export default Login;