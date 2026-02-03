import React from 'react';

function WorkoutForm({ name, setName, duration, setDuration, cpm, setCpm, onClear }) {
  return (
  <div className="form-container">
    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Workout Details</h2>
      <h2>Workout Details</h2> {/* [cite: 6] */}
      
      <label>Exercise Name</label> {/* [cite: 7] */}
      <input 
        type="text" 
        placeholder="eg. Running, Cycling" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      /> {/* [cite: 8, 41] */}

      <br />
      <label>Duration (Minutes)</label> {/* [cite: 9] */}
      <input 
        type="number" 
        value={duration} 
        onChange={(e) => setDuration(e.target.value)} 
      /> {/* [cite: 10, 41] */}

      <br />
      <label>Calories Per Minute</label> {/* [cite: 11] */}
      <input 
        type="number" 
        value={cpm} 
        onChange={(e) => setCpm(e.target.value)} 
      /> {/* [cite: 12, 41] */}

     <button onClick={onClear} className="button2">Clear Log</button>
 
  </div>
  );
}

export default WorkoutForm;