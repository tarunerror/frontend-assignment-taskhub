const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS || 10),
  jwtSecret: process.env.JWT_SECRET || "development-secret-change-me",
  mongodbUri: process.env.MONGODB_URI || "",
  port: Number(process.env.PORT || 5000),
};
