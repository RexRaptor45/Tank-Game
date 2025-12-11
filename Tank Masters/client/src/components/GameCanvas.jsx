import React, { useEffect, useRef, useState } from "react";
import * as API from "../api/api";
import { playSceneMusic } from "../utils/musicShim";

const SPRITE_PATH = "/assets/sprites/";
const SFX_PATH = "/assets/sfx/";

// carga de imágenes
function loadImage(name) {
  const img = new Image();
  img.src = SPRITE_PATH + name + ".png";
  return img;
}

// carga de sonidos
function loadSfx(name) {
  const audio = new Audio(SFX_PATH + name + ".wav");
  return audio;
}

export default function GameCanvas() {
  const canvasRef = useRef(null);
  const sprites = useRef({
    player_idle: loadImage("player_idle"),
    enemy_idle: loadImage("enemy_idle"),
    item_wrench: loadImage("item_wrench"),
  });

  const sfx = useRef({
    shoot: loadSfx("shoot"),
    enemyShoot: loadSfx("enemy_shoot"),
    pickup: loadSfx("pickup"),
    engine: loadSfx("engine"),
    ambient: loadSfx("ambient"),
  });

  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 1000;
    canvas.height = 700;

    // game state
    let player = { x: 450, y: 300, w: 64, h: 64, speed: 5, lastShot: 0, shootCD: 200 };
    let bullets = [];
    let ebullets = [];
    let enemies = [];
    let items = [];

    let lastSpawn = performance.now();
    let raf;

    const keys = {};

    function kdown(e) {
      keys[e.code] = true;
    }
    function kup(e) {
      keys[e.code] = false;
    }

    window.addEventListener("keydown", kdown);
    window.addEventListener("keyup", kup);

    // spawn de enemigos y items
    function spawnEnemy() {
      if (enemies.length > 8) return;

      const side = Math.floor(Math.random() * 4);
      let x = 0,
        y = 0;

      if (side === 0) {
        x = Math.random() * canvas.width;
        y = -80;
      }
      if (side === 1) {
        x = canvas.width + 80;
        y = Math.random() * canvas.height;
      }
      if (side === 2) {
        x = Math.random() * canvas.width;
        y = canvas.height + 80;
      }
      if (side === 3) {
        x = -80;
        y = Math.random() * canvas.height;
      }

      enemies.push({
        x,
        y,
        w: 64,
        h: 64,
        speed: 1 + Math.random(),
        hp: 2,
        lastShot: 0,
        shootCD: 1000 + Math.random() * 1000,
      });
    }

    function spawnItem() {
      items.push({
        x: Math.random() * (canvas.width - 80) + 40,
        y: Math.random() * (canvas.height - 80) + 40,
        w: 32,
        h: 32,
      });
    }

    function rect(a, b) {
      return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

    function update() {
      // movement
      let vx = 0,
        vy = 0;
      if (keys["KeyW"]) vy = -1;
      if (keys["KeyS"]) vy = 1;
      if (keys["KeyA"]) vx = -1;
      if (keys["KeyD"]) vx = 1;

      const L = Math.hypot(vx, vy);
      if (L > 0) {
        vx /= L;
        vy /= L;
      }

      player.x += vx * player.speed;
      player.y += vy * player.speed;

      // boundaries
      player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));
      player.y = Math.max(0, Math.min(canvas.height - player.h, player.y));

      // shoot
      if (keys["Space"] && performance.now() - player.lastShot > player.shootCD) {
        bullets.push({
          x: player.x + player.w / 2,
          y: player.y,
          vx: 0,
          vy: -10,
        });
        player.lastShot = performance.now();
        sfx.current.shoot.play();
      }

      // update bullets
      bullets = bullets.filter((b) => {
        b.x += b.vx;
        b.y += b.vy;

        if (b.y < -10) return false;

        for (let i = enemies.length - 1; i >= 0; i--) {
          if (rect({ x: b.x, y: b.y, w: 8, h: 8 }, enemies[i])) {
            enemies[i].hp -= 1;
            if (enemies[i].hp <= 0) {
              enemies.splice(i, 1);
              setScore((s) => s + 50);
            }
            return false;
          }
        }

        return true;
      });

      // enemies AI
      const now = performance.now();
      for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];

        const dx = player.x - en.x;
        const dy = player.y - en.y;
        const d = Math.hypot(dx, dy);

        if (d > 2) {
          en.x += (dx / d) * en.speed;
          en.y += (dy / d) * en.speed;
        }

        if (now - en.lastShot > en.shootCD) {
          en.lastShot = now;
          const ang = Math.atan2(dy, dx);
          ebullets.push({
            x: en.x + en.w / 2,
            y: en.y + en.h / 2,
            vx: Math.cos(ang) * 4,
            vy: Math.sin(ang) * 4,
          });
          sfx.current.enemyShoot.play();
        }

        if (rect(en, player)) {
          setLives((l) => l - 1);
          enemies.splice(i, 1);
        }
      }

      // enemy bullets
      ebullets = ebullets.filter((b) => {
        b.x += b.vx;
        b.y += b.vy;

        if (rect({ x: b.x, y: b.y, w: 8, h: 8 }, player)) {
          setLives((l) => l - 1);
          return false;
        }
        return b.x >= -20 && b.x <= canvas.width + 20 && b.y >= -20 && b.y <= canvas.height + 20;
      });

      // items
      items = items.filter((it) => {
        if (rect(it, player)) {
          setLives((l) => l + 1);
          sfx.current.pickup.play();
          return false;
        }
        return true;
      });

      // spawns
      if (now - lastSpawn > 1500) {
        spawnEnemy();
        lastSpawn = now;
      }

      if (Math.random() < 0.002) spawnItem();
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#071017";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // player
      ctx.drawImage(sprites.current.player_idle, player.x, player.y, player.w, player.h);

      enemies.forEach((en) => {
        ctx.drawImage(sprites.current.enemy_idle, en.x, en.y, en.w, en.h);
      });

      ctx.fillStyle = "yellow";
      bullets.forEach((b) => ctx.fillRect(b.x - 4, b.y - 4, 8, 8));

      ctx.fillStyle = "red";
      ebullets.forEach((b) => ctx.fillRect(b.x - 4, b.y - 4, 8, 8));

      items.forEach((it) => {
        ctx.drawImage(sprites.current.item_wrench, it.x, it.y, it.w, it.h);
      });
    }

    function loop() {
      if (!running) return;
      update();
      draw();
      raf = requestAnimationFrame(loop);
    }

    // START
    setRunning(true);
    playSceneMusic("battle");

    sfx.current.engine.loop = true;
    sfx.current.engine.play();

    sfx.current.ambient.loop = true;
    sfx.current.ambient.play();

    loop();

    return () => {
      setRunning(false);
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", kdown);
      window.removeEventListener("keyup", kup);

      Object.values(sfx.current).forEach((a) => {
        try {
          a.pause();
          a.currentTime = 0;
        } catch {}
      });
    };
  }, []);

  // cuando muere
  useEffect(() => {
    if (lives <= 0 && running) {
      setRunning(false);
      const token = localStorage.getItem("token");
      if (token) API.postScore(token, score);
      setTimeout(() => alert("Partida finalizada. Puntaje: " + score), 200);
    }
  }, [lives]);

  return (
    <div style={{ textAlign: "center" }}>
      <div className="hud" style={{ display: "flex", justifyContent: "center", gap: 20 }}>
        <div className="hudBox">Puntos: {score}</div>
        <div className="hudBox">Vidas: {lives}</div>
      </div>
      <canvas
        ref={canvasRef}
        width={1000}
        height={700}
        style={{ border: "3px solid #2a5d33", borderRadius: 6 }}
      />
    </div>
  );
}
