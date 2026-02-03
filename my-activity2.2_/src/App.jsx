import { useState } from 'react';
import WorkoutForm from './WorkoutForm';
import BurnSummary from './BurnSummary';
import './App.css';

function App() {
  // Requirement #2: Use state variables for inputs [cite: 42]
  const [name, setName] = useState(''); 
  const [duration, setDuration] = useState(0); 
  const [cpm, setCpm] = useState(0); 

  // Requirement #5: Reset button clears the data [cite: 46]
  const handleClear = () => {
    setName('');
    setDuration(0);
    setCpm(0);
  }; 

  return (
    <div className="App">
      <h1>Fitness Fuel Calculator</h1> {/* [cite: 2] */}
      <p>Workout Tracker</p> {/* [cite: 4] */}
      
      <WorkoutForm 
        name={name} setName={setName} 
        duration={duration} setDuration={setDuration} 
        cpm={cpm} setCpm={setCpm} 
        onClear={handleClear} 
      />

      <BurnSummary 
        name={name} 
        duration={duration} 
        caloriesPerMin={cpm} 
      />
    </div>
  );
}

export default App;