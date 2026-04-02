const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();
const authController = require("../controllers/authController");
const { validateRegister } = require("../middleware/validateRegister");

/* ================= VALIDATION HANDLER ================= */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
    });
  }
  next();
};

/* ================= SIGNUP ================= */
router.post(
  "/signup",
  validateRegister,
  validateRequest,
  authController.register
);

/* ================= LOGIN ================= */
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validateRequest,
  authController.login
);

/* ================= GOOGLE LOGIN ================= */
router.post(
  "/google",
  [
    body("idToken").notEmpty().withMessage("Google ID token required"),
  ],
  validateRequest,
  authController.googleLogin
);

/* ================= REFRESH TOKEN ================= */
router.post(
  "/refresh-token",
  [
    body("refreshToken").notEmpty().withMessage("Refresh token required"),
  ],
  validateRequest,
  authController.refreshToken
);

/* ================= LOGOUT ================= */
router.post("/logout", authController.logout);

module.exports = router;