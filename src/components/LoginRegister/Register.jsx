import { useEffect, useState } from "react";
import React from "react";
import './Register.css'
import { FaUser, FaLock, FaEnvelope  } from "react-icons/fa";


const Register = () => {

    const [action, setAction] = useState('');

    const loginLink = () => {
      setAction('Active')
    }

    return (
      <div className={`wrapper${action}`} id="register">
        <div className="form-box register">
          <form action="">
          <h1>Registration</h1>
            <div className="input-box">
              <input type="text" placeholder="Username" required/>
              <FaUser className="icon"/>
            </div>

            <div className="input-box">
              <input type="email" placeholder="Email" required/>
              <FaEnvelope className="icon"/>
            </div>

            <div className="input-box">
              <input type="password" placeholder="Password" required></input>
              <FaLock className="icon"/>
            </div>

            <div className="remember-forgot">
              <label><input type="checkbox">
              </input>I agree to the terms and conditions</label>
            </div>

                
            <button type="submit">Register</button>

            <div className="register-link">
              <p>Already have an account? 
              <a href="#" onClick={loginLink}>Login</a></p>
            </div>
          </form>
        </div>
      </div>
    );
}

export default Register;