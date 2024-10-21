import { useEffect, useState } from "react";
import React from "react";
import './LoginRegister.css';
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();           // Manejamos de mejor manera la navegación
    const [action, setAction] = useState('');

    const loginLink = (e) => {
      e.preventDefault();
      navigate('/login');                     // Navegamos a la ruta de login programáticamente
    }

    return (
      <div className={`wrapper ${action}`} id="register">
        <div className="form-box register">
          <form action="">
            <h1>Registration</h1>
            <div className="input-box">
              <input type="text" placeholder="Username" required />
              <FaUser className="icon" />
            </div>

            <div className="input-box">
              <input type="email" placeholder="Email" required />
              <FaEnvelope className="icon" />
            </div>

            <div className="input-box">
              <input type="password" placeholder="Password" required />
              <FaLock className="icon" />
            </div>

            <div className="remember-forgot">
              <label>
                <input type="checkbox" />
                I agree to the terms and conditions
              </label>
            </div>

            <button type="submit">Register</button>

            <div className="register-link">
              <p>Already have an account? 
                <a href="#" onClick={loginLink}>Login</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    );
}

export default Register;
