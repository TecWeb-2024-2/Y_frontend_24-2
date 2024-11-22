import React, { useState, useEffect } from 'react';
import Piece from '../ChessPiece/ChessPiece';
import './ChessCombatModal.css';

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

        <div className="combat-area">
          <div className={`combatant ${turn === 'attacker' ? 'active' : ''}`}>
            <h3>Atacante: {attackerPiece.typeShow} {attackerPiece.colorShow}</h3>
            <div class="piece-3d-container">
              <Piece
                color={attackerPiece.color}
                piece={attackerPiece.type}
                className="piece-3d attacker"
              />
            </div>
            <div className="combat-stats">
              <div className="combat-stat">
                <span>HP:</span>
                <span>{attackerHealth}</span>
              </div>
              <div className="combat-stat">
                <span>Ataque:</span>
                <span>{attackerPiece.attack}</span>
              </div>
              <div className="combat-stat">
                <span>Defensa:</span>
                <span>{attackerPiece.defense}</span>
              </div>
            </div>
          </div>

          <div className={`combatant ${turn === 'defender' ? 'active' : ''}`}>
            <h3>Defensor: {defenderPiece.typeShow} {defenderPiece.colorShow}</h3>
            <div class="piece-3d-container">
              <Piece
                color={defenderPiece.color}
                piece={defenderPiece.type}
                className="piece-3d defender"
              />
            </div>
            <div className="combat-stats">
              <div className="combat-stat">
                <span>HP:</span>
                <span>{defenderHealth}</span>
              </div>
              <div className="combat-stat">
                <span>Ataque:</span>
                <span>{defenderPiece.attack}</span>
              </div>
              <div className="combat-stat">
                <span>Defensa:</span>
                <span>{defenderPiece.defense}</span>
              </div>
            </div>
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
