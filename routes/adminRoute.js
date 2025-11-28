const express = require( "express");
const jwt = require( "jsonwebtoken");
const Contact= require("../models/contact")

const router = express.Router();

// DEFAULT ADMIN LOGIN INFO
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "123456";  // ← Ye default password hai

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ email }, "ritik09x2", { expiresIn: "7d" });

  return res.status(200).json({ token });
});




module.exports= router;
