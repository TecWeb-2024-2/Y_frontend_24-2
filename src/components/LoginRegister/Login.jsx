import './LoginRegister.css';
import { FaUser, FaLock } from "react-icons/fa";

const LoginModal = ({ isOpen, closeModal, openRegisterModal }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <section className="wrapper" id="login">
        <button className="close-button" onClick={closeModal}>X</button>
        <article className="form-box login">
          <form>
            <h1>Login</h1>
            <fieldset className="input-box">
              <input type="text" placeholder="Username" required />
              <FaUser className="icon" />
            </fieldset>

            <fieldset className="input-box">
              <input type="password" placeholder="Password" required />
              <FaLock className="icon" />
            </fieldset>

            <button type="submit">Login</button>

            <footer className="register-link">
              <p>Don't have an account? 
                <a onClick={openRegisterModal}>Register</a>
              </p>
            </footer>
          </form>
        </article>
      </section>
    </div>
  );
};

export default LoginModal;
