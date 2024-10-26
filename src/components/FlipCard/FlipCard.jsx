import React, { useState, useEffect } from 'react';
import './FlipCard.css'
import ModalFlipCard from './ModalFlipCard';

const FlipCard = ({piece, piece_img_position}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Detecta si estamos en una pantalla móvil
  useEffect(() => {
    const checkScreenSize = () => {
      // Compara si cumple con el tamaño de móvil
      setIsMobile(window.innerWidth <= 1023);
    };
    
    // Detecta cambios de tamaño de pantalla
    window.addEventListener('resize', checkScreenSize);
    
    // Configura el tamaño inicial
    checkScreenSize();

    // Limpia el event listener cuando el componente se desmonta
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };


  return (
    <div className="flip-card-container">
      {isMobile ? (
        // Vista móvil: Al hacer clic se abre un modal
        <div className="flip-card-mobile" onClick={openModal}>
          <h3>Vista móvil: Pieza</h3>
        </div>
      ) : (

      // Vista de escritorio: Tarjeta que se da vuelta
      <div className='flip-card'>
        <div class='thecard'>
          <div class='thefront' style={{backgroundPosition: `${piece_img_position}% 0` }}></div>
          <div class='theback'>
            {piece}
          </div>
        </div>
      </div>
      )}

      {isMobile && isModalOpen && (
        // Modal que se abre al hacer clic en la tarjeta móvil
        <ModalFlipCard closeModal={closeModal}>
          <h2>Nombre de la pieza</h2>
          <p>Detalles de la pieza</p>
        </ModalFlipCard>
      )}
    </div>

  );
};

export default FlipCard;