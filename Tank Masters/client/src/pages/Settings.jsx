import React, { useEffect, useState } from "react";
import { setVolume } from "../utils/musicShim";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const [vs, setVs] = useState(0.5);
  const nav = useNavigate();

  useEffect(() => {
    setVolume(vs);
  }, [vs]);

  return (
    <div className="page-background">
      <div className="panel" style={{ maxWidth: 500 }}>

        <h1 className="panel-title">⚙️ Configuración</h1>

        <div style={{ marginTop: 20 }}>
          <label style={{ fontSize: "18px", fontWeight: "bold" }}>
            Volumen de Música
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={vs}
            onChange={(e) => setVs(e.target.value)}
            style={{
              width: "100%",
              marginTop: "15px",
              accentColor: "#2ecc71",
              cursor: "pointer",
            }}
          />
        </div>

        <button
          className="btn-secondary"
          style={{ marginTop: 30 }}
          onClick={() => nav("/")}
        >
          ⬅ Guardar y volver
        </button>

      </div>
    </div>
  );
}
