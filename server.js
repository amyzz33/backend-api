const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const { initSocket } = require("./socket/socket");

/* ================= CONNECT DATABASE ================= */
connectDB();

const app = express();

/* ================= MIDDLEWARES ================= */

// ✅ JSON parser
app.use(express.json());

// ✅ CORS (mobile friendly)
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

/* ================= CREATE SERVER ================= */
const server = http.createServer(app);

/* ================= SOCKET ================= */
const io = initSocket(server);

// make socket available everywhere
app.use((req, res, next) => {
  req.io = io;
  next();
});

console.log("Routes initialized");

/* ================= ROUTES ================= */

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));
app.use("/api/clubs", require("./routes/clubRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/rides", require("./routes/rideRoutes"));
app.use("/api/search", require("./routes/searchRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/conversations", require("./routes/conversationRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));

/* ================= TEST ROUTES ================= */

// ✅ HEALTH CHECK
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* ================= ERROR HANDLING ================= */

// 404
app.use((req, res) => {
  res.status(404).json({ msg: "Route not found" });
});

// GLOBAL ERROR
app.use((err, req, res, next) => {
  console.error("FULL ERROR:", err);
  res.status(500).json({ error: err.message });
});

// Multer specific error
app.use((err, req, res, next) => {
  if (err.message === "Only images and videos allowed") {
    return res.status(400).json({ msg: err.message });
  }
  next(err);
});

/* ================= START SERVER ================= */

const PORT = process.env.PORT || 5000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});