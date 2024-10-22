import React, { createContext, useState } from "react";
import './App.css'
import Navbar from './components/navbar/Navbar'
import Router from './Router'

export const SessionContext = createContext(null);

function App() {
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
    <SessionContext.Provider value={ { isRegisterOpen, openRegisterModal, closeRegisterModal, isLoginOpen, openLoginModal, closeLoginModal } }>
      <>
        <Navbar />
        <Router />
      </>
    </SessionContext.Provider>
  )
}

export default App
