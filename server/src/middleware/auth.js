const User = require("../models/User");
const { verifyToken } = require("../utils/token");

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const token = authHeader.replace("Bearer ", "").trim();

  try {
    const payload = verifyToken(token);
    const user = await User.findById(payload.userId);

    if (!user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const tokenVersion = Number.isInteger(payload.tokenVersion)
      ? payload.tokenVersion
      : 0;
    const userTokenVersion = Number.isInteger(user.tokenVersion)
      ? user.tokenVersion
      : 0;

    if (tokenVersion !== userTokenVersion) {
      return res.status(401).json({ message: "Authentication required" });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Authentication required" });
  }
}

module.exports = authMiddleware;
