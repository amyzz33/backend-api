const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

/* ================= GET CURRENT USER ================= */
router.get("/me", authMiddleware, userController.getCurrentUser);

/* ================= FOLLOW USER ================= */
router.post("/follow/:id", authMiddleware, userController.followUser);

/* ================= UNFOLLOW USER ================= */
router.post("/unfollow/:id", authMiddleware, userController.unfollowUser);

/* ================= GET USER PROFILE ================= */
router.get("/:id", authMiddleware, userController.getUserProfile);

module.exports = router;