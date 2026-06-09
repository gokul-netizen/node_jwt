import express from "express";
import passport from "../lib/passPort.js";
import { GenerateToken } from "../lib/jwt.js";

const googleRoute = express.Router();

googleRoute.get(
  "/google/login",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

googleRoute.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
  }),
  (req, res) => {
    const token = GenerateToken(req.user.id, req.user.email);

    res.cookie("Token", token, {
      httpOnly: process.env.Environment === "production",
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.redirect('/api/user');
    
  },
);

export default googleRoute;
