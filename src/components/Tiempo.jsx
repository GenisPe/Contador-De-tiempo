import React from "react";

export default function Tiempo({ seconds }) {
    const digits = String(seconds).padStart(4, '0').split(''); // Asegura que siempre haya 6 dígitos
    return ( 
        <div id="contador">
            {digits.map((digit, index) => (
                <div key={index} className="digit">
                    <span>{digit}</span>
                </div>
            ))}
        </div>
    );  
}   

