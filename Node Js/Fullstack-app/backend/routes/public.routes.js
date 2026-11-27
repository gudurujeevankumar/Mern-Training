const express = require("express");
const {
  registerController,
  loginController,
  tokenVerifyController,
} = require("../controllers/auth.controller");

const publicRoute = express.Router();

publicRoute.post("/register", registerController);
publicRoute.post("/login", loginController);
publicRoute.get("/verify", tokenVerifyController);

module.exports = { publicRoute };
