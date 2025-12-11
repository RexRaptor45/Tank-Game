import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { playSceneMusic } from "../utils/musicShim";

export default function Lobby() {
  const nav = useNavigate();

  useEffect(() => {
    playSceneMusic("lobby");
  }, []);

  const username = localStorage.getItem("username") || "Invitado";

  return (
    <div className="page-background">
      <div className="panel">
        <h1 className="panel-title">TANQUES 2D</h1>

        <p className="welcome-text" style={{ fontSize: "20px", marginBottom: "20px" }}>
          Bienvenido, <b>{username}</b>
        </p>

        <div className="menu-buttons" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button className="btn big" onClick={() => nav("/game")}>
            🚀 Jugar
          </button>

          <button className="btn big" onClick={() => nav("/leaderboard")}>
            🏆 Leaderboard
          </button>

          <button className="btn big" onClick={() => nav("/settings")}>
            ⚙️ Configuración
          </button>

          <button className="btn big" onClick={() => nav("/credits")}>
            🎖️ Créditos
          </button>

          <button
            className="btn-secondary"
            style={{ marginTop: "10px" }}
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("username");
              nav("/login");
            }}
          >
            🔒 Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}
