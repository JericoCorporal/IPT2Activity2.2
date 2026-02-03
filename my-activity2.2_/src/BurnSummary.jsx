import React from 'react';

function BurnSummary({ name, duration, caloriesPerMin }) {
  // Formula: Total Burn = Duration x Calories Per Minute 
  const totalBurn = (Number(duration) * Number(caloriesPerMin)).toFixed(2); 

  return (
  <div className="summary-container">
    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Workout Summary</h2>
    <p style={{ opacity: 0.7 }}>Calories burned details</p>
    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px' }}>
       <h3>{name || "---"}</h3>
       <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '5px 0' }}>
         {totalBurn} <span style={{ fontSize: '0.9rem' }}>cal</span>
       </p>
    </div>
  </div>
);
}

export default BurnSummary;