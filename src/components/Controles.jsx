import React from "react";

export default function Controles({ onStart, onStop, onReset, onCountdown }) {
    return (
        <div id="controles">
            <button onClick={onStart} title="Iniciar"><i className="fa-solid fa-play"></i></button>
            <button onClick={onStop} title="Detener"><i className="fa-solid fa-pause"></i></button>
            <button onClick={onReset} title="Reiniciar"><i className="fa-solid fa-rotate-right"></i></button>  
            <button onClick={onCountdown} title="Cuenta Regresiva"><i className="fa-solid fa-backward"></i></button>
        </div>
    );
};