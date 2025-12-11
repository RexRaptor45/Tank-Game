import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const client = new OAuth2Client("AQUÍ_TU_CLIENT_ID");

export async function googleAuth(req, res) {
  try {
    const { credential } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: "AQUÍ_TU_CLIENT_ID",
    });

    const payload = ticket.getPayload();
    const email = payload.email;
    const username = email.split("@")[0];

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        username,
        email,
        password: "google-oauth",
      });
      await user.save();
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      "SECRET_KEY",
      { expiresIn: "7d" }
    );

    res.json({ token, username: user.username });
  } catch (err) {
    res.json({ msg: "error google login" });
  }
}
