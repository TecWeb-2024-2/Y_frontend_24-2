import React, { useState, useEffect } from 'react';
import Piece from '../ChessPiece/ChessPiece';
import './ChessCombatModal.css';

const CombatModal = ({ attackerPiece, defenderPiece, onClose }) => {
  const [message, setMessage] = useState(`${attackerPiece.typeShow} ${attackerPiece.colorShow} inició el combate con un golpe sorpresa 🎯`);
  const [turn, setTurn] = useState('attacker');                                // Determina de quién es el turno
  const [attackerHealth, setAttackerHealth] = useState(attackerPiece.hp);      // Controla vida del atacante
  const [defenderHealth, setDefenderHealth] = useState(defenderPiece.hp);      // Controla vida del defensor
  const [attackerDefenseBuff, setAttackerDefenseBuff] = useState(0);           // Buff de defensa del atacante
  const [defenderDefenseBuff, setDefenderDefenseBuff] = useState(0);           // Buff de defensa del defensor
  const [attackerResilienceUsed, setAttackerResilienceUsed] = useState(false); // Controla uso de Resiliencia
  const [defenderResilienceUsed, setDefenderResilienceUsed] = useState(false); // Controla uso de Resiliencia
  const [attackerBreakerUsed, setAttackerBreakerUsed] = useState(false);       // Controla uso de Quebranta hombres
  const [defenderBreakerUsed, setDefenderBreakerUsed] = useState(false);       // Controla uso de Quebranta hombres

  // Calcula daño basado en la fórmula proporcionada
  const calculateDamage = (attacker, defender, defenderBuff) => {
    const defense = defender.defense + defenderBuff;
    return Math.round(attacker.attack * (1 - defense / (defense + 100)));
  };

  // Golpe inicial del atacante
  useEffect(() => {
    const initialDamage = calculateDamage(attackerPiece, defenderPiece, defenderDefenseBuff);
    setDefenderHealth((prev) => Math.max(prev - initialDamage, 0)); // Aplica daño al defensor
    setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} causó ${initialDamage} de daño con un golpe inicial ⚡`);
  }, []);

  // Verifica si hay un ganador y cierra el modal con el resultado
  useEffect(() => {
    if (attackerHealth <= 0 || defenderHealth <= 0) {
      const winner = attackerHealth > 0 ? attackerPiece.type : defenderPiece.type;
      setTimeout(() => onClose(winner), 1500);
    }
  }, [attackerHealth, defenderHealth, onClose, attackerPiece.typeShow, defenderPiece.typeShow]);

  // Manejo del ataque
  const handleAttack = () => {
    if (turn === 'attacker') {
      const damage = calculateDamage(attackerPiece, defenderPiece, defenderDefenseBuff);
      setDefenderHealth((prev) => Math.max(prev - damage, 0)); // Actualiza HP del defensor
      setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} atacó y causó ${damage} de daño ⚔️`);
      setTurn('defender');
    } else {
      const damage = calculateDamage(defenderPiece, attackerPiece, attackerDefenseBuff);
      setAttackerHealth((prev) => Math.max(prev - damage, 0)); // Actualiza HP del atacante
      setMessage(`${defenderPiece.typeShow} ${defenderPiece.colorShow} contraatacó y causó ${damage} de daño 🛡️`);
      setTurn('attacker');
    }
  };

  // Manejo de Resiliencia
  const handleResilience = () => {
    if (turn === 'attacker' && !attackerResilienceUsed) {
      setAttackerDefenseBuff(15); // Aumenta defensa 15%
      setAttackerResilienceUsed(true);
      setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} usó Resiliencia y aumentó su defensa 🛡️`);
      setTurn('defender');
    } else if (turn === 'defender' && !defenderResilienceUsed) {
      setDefenderDefenseBuff(15); // Aumenta defensa 15%
      setDefenderResilienceUsed(true);
      setMessage(`${defenderPiece.typeShow} ${defenderPiece.colorShow} usó Resiliencia y aumentó su defensa 🛡️`);
      setTurn('attacker');
    }
  };

  // Manejo de Quebranta hombres
  const handleBreaker = () => {
    if (turn === 'attacker' && !attackerBreakerUsed) {
      setDefenderDefenseBuff((prev) => prev - 15); // Reduce defensa del defensor
      setAttackerBreakerUsed(true);
      setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} usó Quebranta hombres y redujo la defensa del enemigo 🪓`);
      setTurn('defender');
    } else if (turn === 'defender' && !defenderBreakerUsed) {
      setAttackerDefenseBuff((prev) => prev - 15); // Reduce defensa del atacante
      setDefenderBreakerUsed(true);
      setMessage(`${defenderPiece.typeShow} ${defenderPiece.colorShow} usó Quebranta hombres y redujo la defensa del enemigo 🪓`);
      setTurn('attacker');
    }
  };

  return (
    <div className="combat-modal-overlay">
      <div className="combat-modal">
        <h2>⚔️ ¡Batalla épica! ⚔️</h2>

        <p className="combat-message">{message}</p>

        <div className="combat-area">
          <div className={`combatant ${turn === 'attacker' ? 'active' : ''}`}>
            <h3>Atacante: {attackerPiece.typeShow} {attackerPiece.colorShow}</h3>
            <div className="piece-3d-container">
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
                <span>{attackerPiece.defense + attackerDefenseBuff}</span>
              </div>
            </div>
          </div>

          <div className={`combatant ${turn === 'defender' ? 'active' : ''}`}>
            <h3>Defensor: {defenderPiece.typeShow} {defenderPiece.colorShow}</h3>
            <div className="piece-3d-container">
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
                <span>{defenderPiece.defense + defenderDefenseBuff}</span>
              </div>
            </div>
          </div>
        </div>

        {attackerHealth > 0 && defenderHealth > 0 ? (
          <div className="combat-actions">
            <button className="combat-button attack-button" onClick={handleAttack}>
              {turn === 'attacker' ? '⚔️ Atacar' : '🛡️ Defender'}
            </button>
            <button
              className="combat-button resilience-button"
              onClick={handleResilience}
              disabled={
                (turn === 'attacker' && attackerResilienceUsed) ||
                (turn === 'defender' && defenderResilienceUsed)
              }
            >
              🛡️ Resiliencia
            </button>
            <button
              className="combat-button breaker-button"
              onClick={handleBreaker}
              disabled={
                (turn === 'attacker' && attackerBreakerUsed) ||
                (turn === 'defender' && defenderBreakerUsed)
              }
            >
              ⚒️ Quebranta hombres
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
