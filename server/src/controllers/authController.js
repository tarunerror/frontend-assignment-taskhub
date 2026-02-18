const bcrypt = require("bcryptjs");
const { z } = require("zod");
const { bcryptRounds } = require("../config/env");
const User = require("../models/User");
const { createToken } = require("../utils/token");
const { toPublicUser } = require("../utils/user");

const registerSchema = z.object({
  email: z.email(),
  name: z.string().trim().min(1, "Name is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
});

async function register(req, res) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const { email, name, password } = parsed.data;
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    return res.status(409).json({ message: "User with this email already exists" });
  }

  const passwordHash = await bcrypt.hash(password, bcryptRounds);
  const user = await User.create({ email, name, passwordHash });
  const token = createToken(user._id.toString(), user.tokenVersion || 0);

  return res.status(201).json({
    token,
    user: toPublicUser(user),
  });
}

async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const { email, password } = parsed.data;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = createToken(user._id.toString(), user.tokenVersion || 0);
  return res.status(200).json({
    token,
    user: toPublicUser(user),
  });
}

async function logout(req, res) {
  req.user.tokenVersion = (req.user.tokenVersion || 0) + 1;
  await req.user.save();

  return res.status(200).json({ message: "Logged out successfully" });
}

module.exports = {
  logout,
  login,
  register,
};
