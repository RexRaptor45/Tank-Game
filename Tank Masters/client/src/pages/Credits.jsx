import React from "react";
import { useNavigate } from "react-router-dom";

export default function Credits() {
  const nav = useNavigate();

  return (
    <div className="page-background">
      <div className="credits-card">

        <h1 className="game-title">TANQUES 2D</h1>
        <h3 className="subtitle">Proyecto realizado para la materia IAW</h3>
        <h3 className="subtitle">CBTis 258</h3>

        <h2 className="section-title">Creadores</h2>

        <ul className="creators-list">
          <li>Kevin de Jesús González Zavala</li>
          <li>Oxmar Alexander Ortíz Ordoñez</li>
          <li>Angel Alexander Pravia de León</li>
          <li>Gael David Pravia de León</li>
          <li>Karlos Martínez Rodríguez</li>
        </ul>

        <button className="btn big" onClick={() => nav("/")}>
          ⬅ Regresar
        </button>
      </div>
    </div>
  );
}
