import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as API from "../api/api";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  // --- GOOGLE LOGIN ---
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;

    script.onload = () => {
      google.accounts.id.initialize({
        client_id: "205213313346-gvocgj2kk2h2bver5dco5v9uqv9vnu4n.apps.googleusercontent.com", // CLIENT ID FIJO
        callback: handleGoogleCredential,
      });

      google.accounts.id.renderButton(
        document.getElementById("googleBtn"),
        {
          theme: "filled_black",
          size: "large",
          width: 260,
        }
      );
    };

    document.body.appendChild(script);
  }, []);

  // Maneja respuesta de Google
  async function handleGoogleCredential(response) {
    const r = await API.googleLogin(response.credential);

    if (r.token) {
      localStorage.setItem("token", r.token);
      localStorage.setItem("username", r.username);
      nav("/");
    } else {
      setMsg("Error al iniciar sesión con Google");
    }
  }

  // --- LOGIN NORMAL ---
  async function handleLogin(e) {
    e.preventDefault();
    const u = e.target.username.value.trim();
    const p = e.target.password.value;

    const r = await API.login(u, p);

    if (r.token) {
      localStorage.setItem("token", r.token);
      localStorage.setItem("username", r.username);
      nav("/");
    } else {
      setMsg(r.msg || "Error");
    }
  }

  // --- REGISTRO ---
  async function handleRegister(e) {
    e.preventDefault();
    const u = e.target.regUsername.value.trim();
    const p = e.target.regPassword.value;

    const r = await API.register(u, p);

    if (r.msg === "ok") {
      setMode("login");
      setMsg("Cuenta creada. Inicia sesión.");
    } else {
      setMsg(r.msg || "Error");
    }
  }

  return (
    <div className="login-background">
      <div className="login-card">

        {mode === "login" ? (
          <>
            <h1 className="game-title">TANQUES 2D</h1>

            <form onSubmit={handleLogin} className="form">
              <input name="username" placeholder="Usuario" required />
              <input type="password" name="password" placeholder="Contraseña" required />
              <button className="btn big">Entrar</button>
            </form>

            {/* GOOGLE BUTTON */}
            <div id="googleBtn" style={{ marginTop: 15 }}></div>

            <button className="btn-link" onClick={() => setMode("register")}>
              Crear cuenta
            </button>

            {/* INVITADO */}
            <button
              className="btn-secondary"
              onClick={() => {
                localStorage.removeItem("token");
                nav("/");
              }}
            >
              Entrar como invitado
            </button>

            <div className="msg">{msg}</div>
          </>
        ) : (
          <>
            <h1 className="game-title">Registro</h1>

            <form onSubmit={handleRegister} className="form">
              <input name="regUsername" placeholder="Usuario" required />
              <input type="password" name="regPassword" placeholder="Contraseña" required />
              <button className="btn big">Crear cuenta</button>
            </form>

            <button className="btn-link" onClick={() => setMode("login")}>
              Iniciar sesión
            </button>

            <div className="msg">{msg}</div>
          </>
        )}
      </div>
    </div>
  );
}
