import { useNavigate } from "react-router-dom";
import GameCanvas from "../components/GameCanvas";

export default function GamePage() {
  const nav = useNavigate();

  return (
    <div className="page-background" style={{ textAlign: "center" }}>

      {/* BOTÓN EXIT */}
      <button
        className="btn-exit"
        onClick={() => nav("/")}
      >
        ⬅ Salir
      </button>

      <div style={{ marginTop: 40 }}>
        <GameCanvas />
      </div>

    </div>
  );
}
