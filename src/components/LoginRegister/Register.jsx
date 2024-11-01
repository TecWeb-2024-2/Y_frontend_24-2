import { useState } from "react";
import './LoginRegister.css';
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";

const RegisterModal = ({ isOpen, closeModal, openLoginModal }) => {
  if (!isOpen) return null; // No renderiza el modal si no está abierto

  return (
    <div className="modal-overlay">
      <section className="wrapper" id="register">
        <button className="close-button" onClick={closeModal}>X</button>
        <article className="form-box register">
          <form>
            <h1>Registration</h1>
            
            <fieldset className="input-box">
              <input type="text" placeholder="Username" required />
              <FaUser className="icon" />
            </fieldset>

            <fieldset className="input-box">
              <input type="email" placeholder="Email" required />
              <FaEnvelope className="icon" />
            </fieldset>

            <fieldset className="input-box">
              <input type="password" placeholder="Password" required />
              <FaLock className="icon" />
            </fieldset>

            <section className="remember-forgot">
              <label>
                <input type="checkbox" required />
                I agree to the terms and conditions
              </label>
            </section>

            <button type="submit">Register</button>

            <footer className="register-link">
              <p>Already have an account? 
                <a onClick={openLoginModal}>Login</a>
              </p>
            </footer>
          </form>
        </article>
      </section>
    </div>
  );
};

export default RegisterModal;
