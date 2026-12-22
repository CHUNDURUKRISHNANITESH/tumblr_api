const express = require("express");

const router = express.Router();

const {
  createStory,
  createBulkStories,
  getStories,
  getStoryById,
  updateStory,
  deleteStory,
} = require("../Contoller/StoryController");

router.post("/stories", createStory);

router.post("/stories/bulk", createBulkStories);

router.get("/stories", getStories);

router.get("/stories/:id", getStoryById);

router.put("/stories/:id", updateStory);

router.delete("/stories/:id", deleteStory);

module.exports = router;