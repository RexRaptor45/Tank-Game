const API = 'http://localhost:4000/api';

// ===================== AUTH =====================
export async function register(username, password) {
  const res = await fetch(API + '/auth/register', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return res.json();
}

export async function login(username, password) {
  const res = await fetch(API + '/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return res.json();
}

// ======== GOOGLE LOGIN (única versión, corregida) =========
export async function googleLogin(idToken) {
  const res = await fetch(API + '/auth/google', {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify({ token: idToken })
  });

  return res.json();
}

// ===================== SCORES =====================
export async function postScore(token, score) {
  const res = await fetch(API + '/scores', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ score })
  });
  return res.json();
}

export async function getLeaderboard() {
  const res = await fetch(API + '/scores');
  return res.json();
}
