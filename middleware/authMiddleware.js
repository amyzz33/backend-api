const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    let token;

    // ===============================
    // 1. GET TOKEN FROM HEADER
    // ===============================
    const authHeader = req.header("Authorization");

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    // ===============================
    // 2. CHECK TOKEN EXISTS
    // ===============================
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    // ===============================
    // 3. VERIFY TOKEN
    // ===============================
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    // ===============================
    // 4. FETCH USER FROM DB (IMPORTANT 🔥)
    // ===============================
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // ===============================
    // 5. ATTACH FULL USER
    // ===============================
    req.user = user;

    next();

  } catch (err) {
    console.error("AUTH ERROR:", err.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};