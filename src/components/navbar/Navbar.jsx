import React from "react";
import gameLogo from '../../../assets/Logo.jpg';
import './Navbar.css'

const Navbar = () => {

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
        <li className="link-item"><a className="page-link" href="/register">Registrarse</a></li>
        <li className="link-item"><a className="page-link" href="/login">Iniciar sesión</a></li>
      </ul>

    </nav>
  );
}

export default Navbar;