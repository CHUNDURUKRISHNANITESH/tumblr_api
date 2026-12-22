const Story = require("../Model/StoryModel");

// Create Story
exports.createStory = async (data) => {
  return await Story.create(data);
};

// Bulk Insert
exports.createBulkStories = async (stories) => {
  return await Story.insertMany(stories);
};

// Get All Stories
exports.getStories = async () => {
  return await Story.find();
};

// Get Story By Id
exports.getStoryById = async (id) => {
  return await Story.findOne({ id });
};

// Update Story
exports.updateStory = async (id, data) => {
  return await Story.findOneAndUpdate(
    { id },
    data,
    {
      new: true,
    }
  );
};

// Delete Story
exports.deleteStory = async (id) => {
  return await Story.findOneAndDelete({ id });
};

// Check Story Exists
exports.checkStoryExists = async (id) => {
  return await Story.findOne({ id });
};