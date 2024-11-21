import React, { useState, useEffect } from 'react';
import Piece from '../ChessPiece/ChessPiece';
import './ChessCombatModal.css';

const CombatModal = ({ attackerPiece, defenderPiece, onClose }) => {
  const [attackerHealth, setAttackerHealth] = useState(attackerPiece.hp);
  const [defenderHealth, setDefenderHealth] = useState(defenderPiece.hp);
  const [turn, setTurn] = useState('attacker');
  const [message, setMessage] = useState(`${attackerPiece.typeShow} ${attackerPiece.colorShow} inició el combate ⚔️`);
  const [positionsSwapped, setPositionsSwapped] = useState(false);

  const calculateDamage = (attacker, defender) => {
    return Math.round(
      attacker.attack * (1 - defender.defense / (defender.defense + 100))
    );
  };

  useEffect(() => {
    const initialDamage = calculateDamage(attackerPiece, defenderPiece);
    setDefenderHealth((prev) => Math.max(prev - initialDamage, 0));
    setMessage(`${attackerPiece.typeShow} ${attackerPiece.colorShow} lanzó un golpe inicial causando ${initialDamage} de daño.`);
  }, []);

  useEffect(() => {
    if (attackerHealth <= 0 || defenderHealth <= 0) {
      const winner = attackerHealth > 0 ? attackerPiece.type : defenderPiece.type;
      setTimeout(() => onClose(winner), 2000);
    }
  }, [attackerHealth, defenderHealth, onClose]);

  const handleAttack = () => {
    const damage = turn === 'attacker'
      ? calculateDamage(attackerPiece, defenderPiece)
      : calculateDamage(defenderPiece, attackerPiece);

    if (turn === 'attacker') {
      setDefenderHealth((prev) => Math.max(prev - damage, 0));
      setMessage(`${attackerPiece.typeShow} atacó y causó ${damage} de daño ⚔️`);
    } else {
      setAttackerHealth((prev) => Math.max(prev - damage, 0));
      setMessage(`${defenderPiece.typeShow} contraatacó y causó ${damage} de daño 🛡️`);
    }

    setTurn(turn === 'attacker' ? 'defender' : 'attacker');
    setPositionsSwapped((prev) => !prev); // Alterna las posiciones
  };

  return (
    <div className="combat-modal-overlay">
      <div className="combat-modal">
        <h2>⚔️ ¡Batalla en curso! ⚔️</h2>
        <p className="combat-message">{message}</p>

        <div className={`combat-area ${positionsSwapped ? 'swapped' : ''}`}>
          <div className="combatant attacker">
            <Piece
              color={attackerPiece.color}
              piece={attackerPiece.type}
              className="piece-3d"
            />
            <div className="stats">
              <h3>{attackerPiece.typeShow} {attackerPiece.colorShow}</h3>
              <p>HP: {attackerHealth}</p>
            </div>
          </div>

          <div className="combatant defender">
            <Piece
              color={defenderPiece.color}
              piece={defenderPiece.type}
              className="piece-3d"
            />
            <div className="stats">
              <h3>{defenderPiece.typeShow} {defenderPiece.colorShow}</h3>
              <p>HP: {defenderHealth}</p>
            </div>
          </div>
        </div>

        {attackerHealth > 0 && defenderHealth > 0 ? (
          <div className="combat-actions">
            <button className="combat-button attack-button" onClick={handleAttack}>
              {turn === 'attacker' ? '⚔️ Atacar' : '🛡️ Contraatacar'}
            </button>
            <button className="combat-button exit-button" onClick={() => onClose(null)}>
              ❌ Huir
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
