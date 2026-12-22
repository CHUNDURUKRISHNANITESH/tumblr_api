const express = require("express");

const router = express.Router();

const {
  createPost,
  createBulkPosts,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
} = require("../Contoller/PostController");


router.post("/posts", createPost);

router.post("/posts/bulk", createBulkPosts);

router.get("/posts", getPosts);

router.get("/posts/:id", getPostById);

router.put("/posts/:id", updatePost);

router.delete("/posts/:id", deletePost);
router.put("/posts/:id/like", likePost);

router.put("/posts/:id/unlike", unlikePost);

module.exports = router;