const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");

// GET /api/profile/:user_id
router.get("/profile", authMiddleware, profileController.getProfile);

module.exports = router;
