import React from 'react';
import './ChessFinishModal.css';

const GameEndModal = ({ winner, loser, stats, onExit }) => {
  return (
    <div className="combat-summary-overlay">
      <div className="combat-summary">
        <h1>{winner ? "¡Victoria!" : "Derrota"}</h1>
        <p>
          {winner 
            ? `¡Tu pieza ${winner} derrotó a ${loser}!`
            : `La pieza ${loser} ha derrotado a ${winner}.`}
        </p>

        <div className="stats">
          <h2>Estadísticas del combate</h2>
          <ul>
            <li><strong>Daño total causado:</strong> {/*stats.totalDamage*/}</li>
            <li><strong>Turnos jugados:</strong> {/*stats.turns*/}</li>
            <li><strong>Habilidades usadas:</strong> {/*stats.abilitiesUsed.join(", ")*/}</li>
          </ul>
        </div>

        <div className="actions">
          <button onClick={onExit}>Salir al menú principal</button>
        </div>
      </div>
    </div>
  );
};

export default GameEndModal;
