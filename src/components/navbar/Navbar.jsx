import React, { useContext, useState } from "react";
import gameLogo from '../../../assets/Logo.jpg';
import './Navbar.css'
import RegisterModal from "../LoginRegister/Register";
import LoginModal from "../LoginRegister/Login";
import { SessionContext } from "../../App";
import { AuthContext } from "../../../auth/AuthContext";

const Navbar = () => {
  const {
    userConnected,
    setUserConnected,
    isRegisterOpen,
    openRegisterModal,
    closeRegisterModal,
    isLoginOpen,
    openLoginModal,
    closeLoginModal
  } = useContext(SessionContext)

  const [showMenuContent, setShowMenuContent] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  const {logout} = useContext(AuthContext);
  const [msg, setMsg] = useState("");

  function toggleMenu() {
    if (!showMenuContent) setSelectedClass('selected');
    else setSelectedClass(null);
    setShowMenuContent(!showMenuContent);
  }

  const handleLogout = () => {
    logout();
    setUserConnected(false)
    setMsg("Has hecho logout con éxito")
  }

  return (
    <nav className="navbar">

      <div className="logo">
        <img className="icon" src={gameLogo} />
        <p className="title">AKingDrez</p>
      </div>

        <ul className="links">
          <li className="link-item"><a className="page-link" href="/nosotros">Nosotros</a></li>
          <li className="link-item dropdown">
            <a className="page-link">Documentación</a>
            <div className="dropdown_content">
              <a className="page-link" href="/rules">Reglas</a>
              <a className="page-link" href="/guide">Guia</a>
            </div>
          </li>
          <li className="link-item"><a className="page-link" href="/mainpage">Página principal</a></li>
          { !userConnected ? (
            <>
              <li className="link-item"><button onClick={openRegisterModal} className="page-link">Registrarse</button></li>
              <li className="link-item"><button onClick={openLoginModal} className="page-link">Iniciar sesión</button></li>
            </>
            ) : 
            <>
              <li className="link-item"><button onClick={handleLogout} className="page-link">Desconectarse</button></li>
            </>
          }
        </ul>
        
        {/* Menu button for tablets and mobiles */}
        <div className="dropdown_menu">
          {showMenuContent ? (
            <div className="dropdown_menu_content">
              <a className="page-link" href="/nosotros">Nosotros</a>
              <a className="page-link" href="/rules">Reglas</a>
              <a className="page-link" href="/guide">Guia</a>
              <a className="page-link" href="/mainpage">Página principal</a>
              { !userConnected ? (
                <>
                  <button onClick={openRegisterModal} className="page-link">Registrarse</button>
                  <button onClick={openLoginModal} className="page-link">Iniciar sesión</button>
                </>
                ) : 
                <>
                  <a onClick={() => setUserConnected(false)} className="page-link">Desconectarse</a>
                </>
              }
            </div>
          ) : null}
          <button className={`menu_button ${selectedClass}`} onClick={toggleMenu}></button>
        </div>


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