const express = require("express");
const { getProfile, updateProfile } = require("../controllers/profileController");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.get("/", authMiddleware, getProfile);
router.patch("/", authMiddleware, updateProfile);

module.exports = router;
