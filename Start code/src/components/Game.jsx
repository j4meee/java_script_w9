import { useState } from "react";
import Entity from "./Entity.jsx";
import Logs from "./Logs.jsx";
import GameOver from "./GameOver.jsx";
import "./Game.css";



// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [logs, setLogs] = useState([]);
  const [turnCounter, setTurnCounter] = useState(0);

  // check if game over
  const isGameOver = playerHealth <= 0 || monsterHealth <= 0;

  // get result
  const getResult = () => {
    if (playerHealth <= 0 && monsterHealth <= 0) {
      return "It's a draw!";
    } else if (playerHealth <= 0) {
      return "Monster wins!";
    } else if (monsterHealth <= 0) {
      return "Player wins!";
    } else {
      return "";
    }
  };

  // check if special attack is available
  const isSpecialAttackAvailable = turnCounter > 0 && turnCounter % 3 === 0;

  const resetGame = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setTurnCounter(0);
  };


  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  // player's attack
  const handleAttack = () => {
    if (isGameOver) return;

    // Player attacks
    const playerDamage = getRandomValue(5, 12);
    const newMonsterHealth = monsterHealth - playerDamage;
    setMonsterHealth(Math.max(newMonsterHealth, 0));
    setLogs([...logs, createLogAttack(true, playerDamage)]);

    // monster attacks
    if (newMonsterHealth > 0) {
      const monsterDamage = getRandomValue(8, 15);
      const newPlayerHealth = playerHealth - monsterDamage;
      setPlayerHealth(Math.max(newPlayerHealth, 0));
      setLogs((prevLogs) => [...prevLogs, createLogAttack(false, monsterDamage)]);
    }
    setTurnCounter(turnCounter + 1);
  };

  // player's special attack
  const handleSpecialAttack = () => {
    if (isGameOver || !isSpecialAttackAvailable) return;

    const playerDamage = getRandomValue(10, 20);
    const newMonsterHealth = monsterHealth - playerDamage;
    setMonsterHealth(Math.max(newMonsterHealth, 0));
    setLogs([...logs, createLogAttack(true, playerDamage)]);

    if (newMonsterHealth > 0) {
      const monsterDamage = getRandomValue(8, 15);
      const newPlayerHealth = playerHealth - monsterDamage;
      setPlayerHealth(Math.max(newPlayerHealth, 0));
      setLogs((prevLogs) => [...prevLogs, createLogAttack(false, monsterDamage)]);
    }
    setTurnCounter(turnCounter + 1);
  };


  // player's heal
  const handleHeal = () => {
    if (isGameOver) return;

    // heal player
    const healAmount = getRandomValue(8, 12);
    const newPlayerHealth = Math.min(playerHealth + healAmount, 100);
    setPlayerHealth(newPlayerHealth);
    setLogs([...logs, createLogHeal(healAmount)]);

    // monster attacks
    const monsterDamage = getRandomValue(5, 10);
    const finalPlayerHealth = Math.max(newPlayerHealth - monsterDamage, 0);
    setPlayerHealth(finalPlayerHealth);
    setLogs((prevLogs) => [...prevLogs, createLogAttack(false, monsterDamage)]);

    setTurnCounter(turnCounter + 1);
  };

  // player's surrender
  const handleSurrender = () => {
    setPlayerHealth(0);
    setLogs([...logs, { isPlayer: true, isDamage: true, text: " surrenders!" }]);
  };

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  const getGameStatus = () => {
    const result = getResult();
    if (result === "It's a draw!") return "It's a draw!";
    if (result === "Monster wins!") return "Monster wins!";
    if (result === "Player wins!") return "Player wins!";
    return "";
  };

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  // In your Game.jsx, update the return statement:
  return (
    <div className="game-container">
      <div className="entities">
        <Entity health={playerHealth} name="Player" />
        <Entity health={monsterHealth} name="Monster" />
      </div>

      {isGameOver && (
        <GameOver title={getResult()} restartGame={resetGame} />
      )}

      {!isGameOver && (
        <div className="actions">
          <button className="btn btn--attack" onClick={handleAttack}>Attack</button>
          <button 
            className={`btn btn--special ${!isSpecialAttackAvailable ? 'disabled' : ''}`}
            onClick={handleSpecialAttack}
            disabled={!isSpecialAttackAvailable}
          >Special Attack</button>
            <button className="btn btn--heal" onClick={handleHeal}>Heal</button>
            <button className="btn btn--surrender" onClick={handleSurrender}>Surrender</button>
        </div>
      )}
      <Logs logs={logs} />
    </div>
  );
};

export default Game;
