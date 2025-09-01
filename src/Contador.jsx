import './index.css';
import React, { useEffect, useState, useRef, } from 'react'; // Asegura que React y los hooks estén importados
import Tiempo from './components/Tiempo.jsx'; // Asegúrate de importar el componente tiempo
import Controles from './components/Controles.jsx';
import Alerta from './components/Alerta.jsx';


export default function Contador() {
    const [seconds, setSeconds] = useState(0);// Estado para los segundos
    const [isRunning, setIsRunning] = useState(true);// Estado para saber si el temporizador está corriendo
    const [alertMessage, setAlertMessage] = useState(''); // Estado para el mensaje de alerta
    const [alertVisible, setAlertVisible] = useState(false); // Estado para controlar la visibilidad de la alerta
    const [countdownValue, setCountdownValue] = useState(null); // Estado para el valor de la cuenta regresiva
    const [alertTime, setAlertTime] = useState(null); // Estado para el tiempo de alerta
    const [isCountdown, setIsCountdown] = useState(false); // Estado para saber si es cuenta regresiva
    const intervalRef = useRef(null); // Referencia para el intervalo

    useEffect(() => {  // Efecto para manejar el temporizador
        clearInterval(intervalRef.current); // Limpia cualquier intervalo previo
        intervalRef.current = setInterval(() => {  // Intervalo que se ejecuta cada segundo
            setSeconds(prev => { // Actualiza el estado de los segundos
                if (!isRunning) return prev; // Si no está corriendo, no hace nada
                if (isCountdown) return prev > 0 ? prev - 1 : 0; // Decrementa si es cuenta regresiva
                return prev + 1; // Incrementa si no es cuenta regresiva
            });
        }, 1000);// Ejecuta cada segundo
        return () => clearInterval(intervalRef.current); // Limpia el intervalo al desmontar
    }, [isRunning, isCountdown]); // Dependencias del efecto

    useEffect(() => { // Efecto para manejar la alerta
        if (seconds === alertTime && isRunning) {
            setAlertMessage(`¡Alerta! Has alcanzado los ${alertTime} segundos.`); // Mensaje de alerta
            setAlertVisible(true); // Muestra la alerta

        };
        if (seconds === 0 && isCountdown && isRunning) {
            setAlertMessage('¡Se te acabó el tiempo!'); // Mensaje de alerta
            setAlertVisible(true); // Muestra la alerta
            setIsRunning(false); // Detiene el contador
        }
    }, [seconds, alertTime, isCountdown, isRunning]); // Dependencias del efecto

    useEffect(() => {
        if (alertVisible) {
            const timeout = setTimeout(() => setAlertVisible(false), 3000); // Oculta la alerta después de 3 segundos
            return () => clearTimeout(timeout); // Limpia el timeout al desmontar
        };
    }, [alertVisible]); // Dependencia del efecto

    const handleStart = () => setIsRunning(true); // Función para iniciar el contador
    const handleStop = () => setIsRunning(false); // Función para detener el contador
    const handleReset = () => { // Función para reiniciar el contador
        setSeconds(0);
        setIsRunning(false);
        setAlertVisible(false);
        setIsCountdown(false);
    };
    const handleCountdown = () => { // Función para iniciar la cuenta regresiva
        setSeconds(countdownValue);
        setIsCountdown(true);
        setIsRunning(true);
    };

    return (
        <div id='container'>
            <h1>Contador de Segundos</h1>
            <Tiempo seconds={seconds} />
            <div className='inputs'>
                <label>Cuenta regresiva:  <input className='intext' type="number" value={countdownValue} // Input para la cuenta regresiva
                    onChange={e => setCountdownValue(Number(e.target.value))} />
                </label>
                </div>
                <div className='inputs'>
                    <label>Alarma de tiempo: <input className='intext' type="number" value={alertTime}
                        onChange={e => setAlertTime(Number(e.target.value))} />
                    </label>
                </div>
                <Controles
                    onStart={handleStart}
                    onStop={handleStop}
                    onReset={handleReset}
                    onCountdown={handleCountdown}
                />
                <Alerta
                    open={alertVisible}
                    onClose={() => setAlertVisible(false)}
                    message={alertMessage}
                />
            </div>
            );

}
