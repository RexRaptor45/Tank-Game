import React, { useEffect, useState } from "react";
import * as API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Leaderboard() {
  const [list, setList] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    API.getLeaderboard().then((r) => setList(r));
  }, []);

  return (
    <div className="page-background">
      <div className="panel" style={{ maxWidth: 700 }}>

        <h1 className="panel-title">🏆 Leaderboard</h1>

        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Usuario</th>
              <th>Puntos</th>
            </tr>
          </thead>

          <tbody>
            {list.map((l, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{l.username || l.user || "Invitado"}</td>
                <td>{l.score}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="btn-secondary"
          style={{ marginTop: 30 }}
          onClick={() => nav("/")}
        >
          ⬅ Volver
        </button>

      </div>
    </div>
  );
}
