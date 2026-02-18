const { z } = require("zod");
const User = require("../models/User");
const { toPublicUser } = require("../utils/user");

const updateProfileSchema = z
  .object({
    email: z.string().email("Email must be valid").optional(),
    name: z.string().trim().min(1, "Name cannot be empty").optional(),
  })
  .refine((data) => data.email !== undefined || data.name !== undefined, {
    message: "At least one field is required",
  });

async function getProfile(req, res) {
  return res.status(200).json(toPublicUser(req.user));
}

async function updateProfile(req, res) {
  const parsed = updateProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const updates = parsed.data;
  if (updates.email) {
    const email = updates.email.toLowerCase();
    const existing = await User.findOne({
      _id: { $ne: req.user._id },
      email,
    });

    if (existing) {
      return res.status(409).json({ message: "User with this email already exists" });
    }
    req.user.email = email;
  }

  if (updates.name) {
    req.user.name = updates.name;
  }

  await req.user.save();
  return res.status(200).json(toPublicUser(req.user));
}

module.exports = {
  getProfile,
  updateProfile,
};
