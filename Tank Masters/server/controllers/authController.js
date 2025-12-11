const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { OAuth2Client } = require('google-auth-library');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ======================
// LOGIN NORMAL
// ======================
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const u = await User.findOne({ username });
    if (!u) return res.json({ msg: "Usuario no encontrado" });

    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.json({ msg: "Contraseña incorrecta" });

    const token = jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      msg: "ok",
      token,
      username: u.username,
      progress: u.progress || {}
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({ msg: "Error del servidor" });
  }
};

// ======================
// REGISTRO NORMAL
// ======================
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    const exists = await User.findOne({ username });
    if (exists) return res.json({ msg: "Usuario ya existe" });

    const hashed = await bcrypt.hash(password, 10);

    const u = await User.create({
      username,
      password: hashed,
      progress: {}
    });

    res.json({ msg: "ok" });
  } catch (e) {
    console.log(e);
    res.status(500).json({ msg: "Error del servidor" });
  }
};

// ======================
// LOGIN CON GOOGLE
// ======================
exports.googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    // Verificar token de Google
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const googleEmail = payload.email;
    const googleName = payload.name;

    let user = await User.findOne({ username: googleEmail });

    // Si no existe, crear uno nuevo automáticamente
    if (!user) {
      user = await User.create({
        username: googleEmail,
        password: "GOOGLE_NO_PASSWORD",
        progress: {}
      });
    }

    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({
      msg: "ok",
      token: jwtToken,
      username: user.username,
      progress: user.progress || {}
    });

  } catch (e) {
    console.log(e);
    res.status(401).json({ msg: "Google token inválido" });
  }
};
