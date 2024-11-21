import React, { useState, useEffect } from 'react';
import './ChessCombatModal.css'; // Archivo CSS externo para estilos

const CombatModal = ({ attackerPiece, defenderPiece, attackerType, defenderType, onClose }) => {
  const [attackerHealth, setAttackerHealth] = useState(attackerPiece.hp);
  const [defenderHealth, setDefenderHealth] = useState(defenderPiece.hp);
  const [turn, setTurn] = useState('attacker'); // Determina de quién es el turno

  useEffect(() => {
    // Cierra el modal automáticamente cuando una pieza muere
    if (attackerHealth <= 0 || defenderHealth <= 0) {
      setTimeout(onClose, 1500); // Espera 1.5s antes de cerrar para mostrar el resultado
    }
  }, [attackerHealth, defenderHealth, onClose]);

  const calculateDamage = (attacker, defender) => {
    // Fórmula de consumo de vida
    return Math.round(
      attacker.attack * (1 - defender.defense / (defender.defense + 100))
    );
  };

  const handleAttack = () => {
    if (turn === 'attacker') {
      const damage = calculateDamage(attackerPiece, defenderPiece);
      setDefenderHealth((prev) => Math.max(prev - damage, 0)); // Evita valores negativos
      setTurn('defender');
    } else {
      const damage = calculateDamage(defenderPiece, attackerPiece);
      setAttackerHealth((prev) => Math.max(prev - damage, 0)); // Evita valores negativos
      setTurn('attacker');
    }
  };

  return (
    <div className="combat-modal-overlay">
      <div className="combat-modal">
        <h2>⚔️ ¡Batalla épica! ⚔️</h2>

        <div className="combat-stats">
          <div className={`combat-participant ${turn === 'attacker' ? 'active' : ''}`}>
            <h3>Atacante: {attackerType}</h3>
            <p>HP: {attackerHealth}</p>
            <p>Ataque: {attackerPiece.attack}</p>
            <p>Defensa: {attackerPiece.defense}</p>
          </div>
          <div className={`combat-participant ${turn === 'defender' ? 'active' : ''}`}>
            <h3>Defensor: {defenderType}</h3>
            <p>HP: {defenderHealth}</p>
            <p>Ataque: {defenderPiece.attack}</p>
            <p>Defensa: {defenderPiece.defense}</p>
          </div>
        </div>

        {attackerHealth > 0 && defenderHealth > 0 ? (
          <div className="combat-actions">
            <button className="combat-button attack-button" onClick={handleAttack}>
              {turn === 'attacker' ? '⚔️ Atacar' : '🛡️ Defender'}
            </button>
            <button className="combat-button exit-button" onClick={onClose}>
              ❌ Salir
            </button>
          </div>
        ) : (
          <div className="combat-result">
            <h3>
              {attackerHealth <= 0
                ? `${defenderType} ganó 🏆`
                : `${attackerType} ganó 🏆`}
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default CombatModal;
