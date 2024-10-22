import './LoginRegister.css';
import { FaUser, FaLock } from "react-icons/fa";

const LoginModal = ({ isOpen, closeModal, openRegisterModal }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className={`wrapper`} id="login">
        <button className="close-button" onClick={closeModal}>X</button>
        <div className="form-box login">
          <form>
            <h1>Login</h1>
            <div className="input-box">
              <input type="text" placeholder="Username" required />
              <FaUser className="icon" />
            </div>

            <div className="input-box">
              <input type="password" placeholder="Password" required />
              <FaLock className="icon" />
            </div>

            <button type="submit">Login</button>

            <div className="register-link">
              <p>Don't have an account? 
                <a onClick={openRegisterModal}>Register</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
