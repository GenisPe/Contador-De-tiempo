import React, { useEffect, useState } from 'react';
import SecondsCounter from './components/SecondsCounter';
import Controls from './components/controls';
import './index.css';
import Alerta from './components/Alerta';

function App() {
  const [seconds, setSeconds] = useState(0);// Estado para los segundos
  const [isRunning, setIsRunning] = useState(true);// Estado para saber si el temporizador está corriendo
  const [isCountdown, setIsCountdown] = useState(false);  // Estado para saber si es cuenta regresiva
  const [initialTime, setInitialTime] = useState(null); // Estado para guardar el tiempo inicial de la cuenta regresiva
  const [targetTime, setTargetTime] = useState(null); // Estado para el tiempo objetivo de la alerta
  const [showAlert, setShowAlert] = useState(false);  // Estado para mostrar/ocultar el modal de alerta
  useEffect(() => {  // Efecto para manejar el temporizador
    if (!isRunning) return;
    const interval = setInterval(() => {  // Intervalo que se ejecuta cada segundo
      setSeconds(prev => { // Actualiza el estado de los segundos
        if (isCountdown) {  // Si es una cuenta regresiva
          if (prev <= 0) {  // Si el contador llega a 0, se detiene
            clearInterval(interval);      
            setIsRunning(false);  
            alert("Se te acabó el tiempo!");  
            return 0;     // Resetea a 0 si es cuenta regresiva y llega a 0
          }
          return prev - 1;    // Decrementa el contador si es una cuenta regresiva
        } else {
          if (targetTime !== null && prev + 1 === targetTime) { // Verifica si se ha alcanzado el tiempo objetivo
            alert(`Se alcanzó el tiempo objetivo: ${targetTime} segundos.`);  
          }
          return prev + 1;
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isCountdown, isRunning, targetTime]);

  // Funciones de control
  const stopTimer = () => setIsRunning(false);
  const resumeTimer = () => { if (!isRunning) setIsRunning(true); };
  const resetTimer = () => {
    stopTimer();
    if (isCountdown && initialTime !== null) {
      setSeconds(initialTime);
    } else {
      setSeconds(0);
    }
  };
  const startCountdown = () => {
    const value = parseInt(prompt('Ingresa los segundos para la cuenta regresiva:'), 10);
    if (!isNaN(value) && value > 0) {
      stopTimer();
      setSeconds(value);
      setInitialTime(value);
      setIsCountdown(true);
      setIsRunning(true);
    }
  };
  const handleSetAlert = () => setShowAlert(true);
  return (
    <div id='container'>
      <h1>Contador de Segundos</h1>
      <SecondsCounter seconds={seconds} />
      <Controls
        onStop={stopTimer}
        onResume={resumeTimer}
        onReset={resetTimer}
        onCountdown={startCountdown}
        onSetAlert={handleSetAlert} // Función para abrir el modal de alerta
      />
      {showAlert && (
        <Alerta
          onClose={() => setShowAlert(false)} // cerrar modal
          onConfirm={(value) => setTargetTime(value)} // guardar tiempo objetivo
        />
      )}
    </div>
  );
};

export default App;
