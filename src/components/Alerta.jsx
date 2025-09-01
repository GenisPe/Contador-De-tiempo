import React from "react";

export default function Alerta({ open, message, onClose }) {
    if (!open) return null; // No renderiza nada si 'open' es false
    return (
        <div className="alert-overlay">
            <div className="alert-box" onClick={onClose}>
                <p>{message}</p>
            </div>
        </div>
    );
}