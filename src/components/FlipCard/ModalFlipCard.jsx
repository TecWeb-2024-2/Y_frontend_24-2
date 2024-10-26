import React from 'react';
import './ModalFlipCard.css';

const ModalFlipCard = ({ children, closeModal }) => {
  return (
    <div className="flip-card-modal-background">
      <div className="flip-card-modal-content">
        {children}
        <button className="close-button-flip-card" onClick={closeModal}>Cerrar</button>
      </div>
    </div>
  );
};

export default ModalFlipCard;