const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const postController = require("../controllers/postController");
const upload = require("../middleware/upload");

/* CREATE POST (WITH MEDIA) */
router.post(
  "/create",
  protect,
  upload.array("media", 5),
  postController.createPost
);

/* GLOBAL FEED */
router.get("/", postController.getAllPosts);

/* SMART FEED */
router.get("/feed", protect, postController.getSmartFeed);

/* LIKE / UNLIKE */
router.put("/like/:id", protect, postController.likePost);

/* UPDATE POST */
router.put(
  "/:id",
  protect,
  upload.array("media", 5),
  postController.updatePost
);

/* DELETE POST */
router.delete("/:id", protect, postController.deletePost);

module.exports = router;