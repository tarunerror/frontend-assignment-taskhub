const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");

function createToken(userId, tokenVersion = 0) {
  return jwt.sign({ userId, tokenVersion }, jwtSecret, { expiresIn: "7d" });
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = {
  createToken,
  verifyToken,
};
