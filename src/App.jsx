import React, { createContext, useState, useEffect } from "react";
import './App.css'
import Navbar from './components/navbar/Navbar'
import Router from './Router'
import AuthProvider from '../auth/AuthProvider'

export const SessionContext = createContext(null);
export const PathsContext = createContext(null);

const aboutUsPath = '/nosotros';
const rulesPath = '/rules';
const guidePath = '/guide';
const mainPagePath = '/';
const loginPath = '/login';
const registerPath = '/register';
const gamePath = '/game';
const roomPath = '/rooms/:id';
// Usar path asignado en .env si existe
const backendURl = import.meta.env.VITE_BACKEND_URL ? import.meta.env.VITE_BACKEND_URL : 'https://y-backend-24-2.onrender.com'

function App() {
  const [userConnected, setUserConnected] = useState(false);
  const [isRegisterOpen, setRegisterOpen] = useState(false);
  const [isLoginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("Token en useEffect:", token);
    
    if (token !== null && typeof token === 'string' && token.trim() !== '' && token !== "null") {
      setUserConnected(true);
      console.log("Usuario conectado");
    } else {
      setUserConnected(false); 
      console.log("Usuario no conectado");
    }
  }, []);
  

  const openRegisterModal = () => {
    setRegisterOpen(true);
    setLoginOpen(false); 
  };

  const closeRegisterModal = () => setRegisterOpen(false);

  const openLoginModal = () => {
    setLoginOpen(true);
    setRegisterOpen(false); 
  };

  const closeLoginModal = () => setLoginOpen(false);

  return (
    <AuthProvider>
      <SessionContext.Provider value={{ userConnected, setUserConnected, isRegisterOpen, openRegisterModal, closeRegisterModal, isLoginOpen, openLoginModal, closeLoginModal }}>
        <PathsContext.Provider value={{ 
          mainPagePath,
          loginPath,
          registerPath,
          gamePath,
          roomPath,
          rulesPath,
          guidePath,
          aboutUsPath,
          backendURl
        }}>
          <>
            <Navbar />
            <Router />
          </>
        </PathsContext.Provider>
      </SessionContext.Provider>
    </AuthProvider>
  );
}

export default App