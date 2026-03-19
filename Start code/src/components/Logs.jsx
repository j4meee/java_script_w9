import React from "react";

function Logs({ logs }) {
  return (
    <div className="logs">
      <h3>Battle Log</h3>
      <ul className="logs__list">
        {logs.map((log, index) => (
          <li key={index} className={`logs__item ${log.isPlayer ? 'player' : 'monster'} ${log.isDamage ? 'damage' : 'heal'}`}>
            <span className="logs__actor">{log.isPlayer ? 'Player' : 'Monster'}</span>
            <span className="logs__text">{log.text}</span>
          </li>
        ))}
        {logs.length === 0 && (
          <li className="logs__item">No actions yet. Start fighting!</li>
        )}
      </ul>
    </div>
  );
}

export default Logs;