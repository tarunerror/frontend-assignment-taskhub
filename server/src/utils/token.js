const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");

function createToken(userId) {
  return jwt.sign({ userId }, jwtSecret, { expiresIn: "7d" });
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = {
  createToken,
  verifyToken,
};
