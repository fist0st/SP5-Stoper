import { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const getInitialState = () => {
  const savedData = localStorage.getItem('stopwatch');
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      const seconds = typeof parsed.seconds === 'number' ? parsed.seconds : 0;
      const laps = Array.isArray(parsed.laps) ? parsed.laps : [];
      console.log(`Przywrócono: ${seconds} s, okrążeń: ${laps.length}`);
      return { seconds, laps };
    } catch (error) {
      return { seconds: 0, laps: [] };
    }
  }
  return { seconds: 0, laps: [] };
};

function App() {
  
  const initialStateRef = useRef(null);
  if (initialStateRef.current === null) {
    initialStateRef.current = getInitialState();
  }

  const [seconds, setSeconds] = useState(initialStateRef.current.seconds);
  const [laps, setLaps] = useState(initialStateRef.current.laps);
  const [isRunning, setIsRunning] = useState(false);

  
  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }

   
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]);

 
  const saveToStorage = (currentSeconds, currentLaps) => {
    const dataToSave = {
      seconds: currentSeconds,
      laps: currentLaps,
    };
    localStorage.setItem('stopwatch', JSON.stringify(dataToSave));
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    saveToStorage(seconds, laps);
  };

  const handleLap = () => {
    const updatedLaps = [...laps, seconds];
    setLaps(updatedLaps);
    saveToStorage(seconds, updatedLaps);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log([]);
    saveToStorage(0, []);
  };

  const handleClearStorage = () => {
    localStorage.removeItem('stopwatch');
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log('Pamięć wyczyszczona');
  };

  return (
    <div className="container mt-4">
      <h2>Stoper</h2>
      <h1 className="display-4">{seconds} s</h1>

      <div className="btn-group mb-3" role="group">
        <button
          type="button"
          className="btn btn-success"
          onClick={handleStart}
          disabled={isRunning}
        >
          Start
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleStop}
          disabled={!isRunning}
        >
          Stop
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
        >
          Reset
        </button>
        <button
          type="button"
          className="btn btn-info"
          onClick={handleLap}
          disabled={!isRunning}
        >
          Okrążenie
        </button>
      </div>

      <div className="mb-3">
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={handleClearStorage}
        >
          Wyczyść pamięć
        </button>
      </div>

      {laps.length > 0 && (
        <ol className="list-group list-group-numbered" style={{display:'flex', alignItems:'center'}}>
          {laps.map((lapTime, index) => (
            <li key={index} className="list-group-item">
              {lapTime} s
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default App;

