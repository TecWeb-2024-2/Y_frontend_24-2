import React, { useState, useEffect } from 'react';
import './ChessCombatModal.css'; // Archivo CSS externo para estilos

const CombatModal = ({ attackerPiece, defenderPiece, onClose }) => {
  const [attackerHealth, setAttackerHealth] = useState(attackerPiece.hp);
  const [defenderHealth, setDefenderHealth] = useState(defenderPiece.hp);
  const [turn, setTurn] = useState('attacker'); // Determina de quién es el turno
  const [message, setMessage] = useState(`${attackerPiece.typeShow} ${attackerPiece.colorShow} inició el combate con un golpe sorpresa 🎯`);

  // Calcula daño basado en la fórmula proporcionada
  const calculateDamage = (attacker, defender) => {
    return Math.round(
      attacker.attack * (1 - defender.defense / (defender.defense + 100))
    );
  };

  // Golpe inicial del atacante
  useEffect(() => {
    const initialDamage = calculateDamage(attackerPiece, defenderPiece);
    setDefenderHealth((prev) => Math.max(prev - initialDamage, 0)); // Aplica daño al defensor
    setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} causó ${initialDamage} de daño con un golpe inicial ⚡`);
  }, []); // Solo ejecuta una vez al montar el componente

  // Verifica si hay un ganador y cierra el modal con el resultado
  useEffect(() => {
    if (attackerHealth <= 0 || defenderHealth <= 0) {
      const winner = attackerHealth > 0 ? attackerPiece.type : defenderPiece.type;
      setTimeout(() => onClose(winner), 1500); // Espera para mostrar el resultado
    }
  }, [attackerHealth, defenderHealth, onClose, attackerPiece.typeShow, defenderPiece.typeShow]);

  // Manejo del ataque
  const handleAttack = () => {
    if (turn === 'attacker') {
      const damage = calculateDamage(attackerPiece, defenderPiece);
      setDefenderHealth((prev) => Math.max(prev - damage, 0)); // Actualiza HP del defensor
      setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} atacó y causó ${damage} de daño ⚔️`);
      setTurn('defender');
    } else {
      const damage = calculateDamage(defenderPiece, attackerPiece);
      setAttackerHealth((prev) => Math.max(prev - damage, 0)); // Actualiza HP del atacante
      setMessage(`${defenderPiece.typeShow}  ${defenderPiece.colorShow} contraatacó y causó ${damage} de daño 🛡️`);
      setTurn('attacker');
    }
  };

  return (
    <div className="combat-modal-overlay">
      <div className="combat-modal">
        <h2>⚔️ ¡Batalla épica! ⚔️</h2>

        <p className="combat-message">{message}</p> {/* Mensaje dinámico */}

        <div className="combat-stats">
          <div className={`combat-participant ${turn === 'attacker' ? 'active' : ''}`}>
            <h3>Atacante: {attackerPiece.typeShow} {attackerPiece.colorShow}</h3>
            <p>HP: {attackerHealth}</p>
            <p>Ataque: {attackerPiece.attack}</p>
            <p>Defensa: {attackerPiece.defense}</p>
          </div>
          <div className={`combat-participant ${turn === 'defender' ? 'active' : ''}`}>
            <h3>Defensor: {defenderPiece.typeShow} {defenderPiece.colorShow}</h3>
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
            <button className="combat-button exit-button" onClick={() => onClose(null)}>
              ❌ Salir
            </button>
          </div>
        ) : (
          <div className="combat-result">
            <h3>
              {attackerHealth <= 0
                ? `${defenderPiece.typeShow} ${defenderPiece.colorShow} ganó 🏆`
                : `${attackerPiece.typeShow} ${attackerPiece.colorShow} ganó 🏆`}
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default CombatModal;
