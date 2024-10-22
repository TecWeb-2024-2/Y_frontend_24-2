import { useState } from "react";
import React from "react";
import gameLogo from '../../../assets/Logo.jpg';
import './Navbar.css'
import RegisterModal from "../LoginRegister/Register";
import LoginModal from "../LoginRegister/Login";

const Navbar = () => {

  const [isRegisterOpen, setRegisterOpen] = useState(false);
  const [isLoginOpen, setLoginOpen] = useState(false);

  const openRegisterModal = () => {
    setRegisterOpen(true);
    setLoginOpen(false); // Cerramos el modal de login si está abierto
  };

  const closeRegisterModal = () => setRegisterOpen(false);

  const openLoginModal = () => {
    setLoginOpen(true);
    setRegisterOpen(false); // Cerramos el modal de registro si está abierto
  };

  const closeLoginModal = () => setLoginOpen(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <img className="icon" src={gameLogo} />
        <p className="title">AKingDrez</p>
      </div>

      <ul className="links">
        <li className="link-item"><a className="page-link" href="#">Nosotros</a></li>
        <li className="link-item"><a className="page-link" href="#">Documentación</a></li>
        <li className="link-item"><a className="page-link" href="/mainpage">Página principal</a></li>
        {/* <li className="link-item"><a className="page-link" href="/register">Registrarse</a></li>
        <li className="link-item"><a className="page-link" href="/login">Iniciar sesión</a></li> */}
        <li className="link-item"><button onClick={openRegisterModal} className="page-link">Registrarse</button></li>
        <li className="link-item"><button onClick={openLoginModal} className="page-link">Iniciar sesión</button></li>
      </ul>

      <div>
        <RegisterModal 
          isOpen={isRegisterOpen} 
          closeModal={closeRegisterModal} 
          openLoginModal={openLoginModal} 
        />
        <LoginModal 
          isOpen={isLoginOpen} 
          closeModal={closeLoginModal} 
          openRegisterModal={openRegisterModal} 
        />
      </div>

    </nav>
  );
}

export default Navbar;