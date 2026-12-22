const StoryService = require("../Services/StoryService");

// Create Story
exports.createStory = async (req, res) => {
  try {
    const { id, username, image, video } = req.body;

    const existingStory = await StoryService.checkStoryExists(id);

    if (existingStory) {
      return res.status(400).json({
        success: false,
        message: "Story already exists",
      });
    }

    const data = await StoryService.createStory({
      id,
      username,
      image,
      video,
    });

    res.status(201).json({
      success: true,
      message: "Story created successfully",
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// Bulk Insert Stories
exports.createBulkStories = async (req, res) => {

  try {

    const stories = req.body;

    const data = await StoryService.createBulkStories(stories);

    res.status(201).json({
      success: true,
      message: "Stories inserted successfully",
      count: data.length,
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// Get All Stories
exports.getStories = async (req, res) => {

  try {

    const data = await StoryService.getStories();

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// Get Story By Id
exports.getStoryById = async (req, res) => {

  try {

    const { id } = req.params;

    const data = await StoryService.getStoryById(id);

    if (!data) {

      return res.status(404).json({
        success: false,
        message: "Story not found",
      });

    }

    res.status(200).json({
      success: true,
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// Update Story
exports.updateStory = async (req, res) => {

  try {

    const { id } = req.params;

    const data = await StoryService.updateStory(id, req.body);

    if (!data) {

      return res.status(404).json({
        success: false,
        message: "Story not found",
      });

    }

    res.status(200).json({
      success: true,
      message: "Story updated successfully",
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// Delete Story
exports.deleteStory = async (req, res) => {

  try {

    const { id } = req.params;

    const data = await StoryService.deleteStory(id);

    if (!data) {

      return res.status(404).json({
        success: false,
        message: "Story not found",
      });

    }

    res.status(200).json({
      success: true,
      message: "Story deleted successfully",
      data,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};