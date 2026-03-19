import React from "react";

function Entity({ health, name }) {
  const displayHealth = Math.max(0, Math.min(100, health));
  
  return (
    <div className="entity">
      <h2>{name}</h2>
      <div className="health-bar">
        <div 
          className="health-bar__value"
          style={{ width: `${displayHealth}%` }}
        >
          <span>{displayHealth}%</span>
        </div>
      </div>
    </div>
  );
}

export default Entity;