import { useState } from "react";
import './LoginRegister.css';
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";

const RegisterModal = ({ isOpen, closeModal, openLoginModal }) => {
  if (!isOpen) return null; // No renderiza el modal si no está abierto

  return (
    <div className="modal-overlay">
      <div className={`wrapper`} id="register">
        <button className="close-button" onClick={closeModal}>X</button>
        <div className="form-box register">
          <form>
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
                <input type="checkbox" required/>
                I agree to the terms and conditions
              </label>
            </div>

            <button type="submit">Register</button>

            <div className="register-link">
              <p>Already have an account? 
                <a onClick={openLoginModal}>Login</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
