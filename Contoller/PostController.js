const PostService = require("../Services/PostService");

// Create Post
exports.createPost = async (req, res) => {
  try {
    const { id, username, profile, postImage, caption, likes } = req.body;

    const existingPost = await PostService.checkPostExists(id);

    if (existingPost) {
      return res.status(400).json({
        success: false,
        message: "Post already exists",
      });
    }

    const data = await PostService.createPost({
      id,
      username,
      profile,
      postImage,
      caption,
      likes,
    });

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Bulk Insert
exports.createBulkPosts = async (req, res) => {
  try {
    const posts = req.body;

    const data = await PostService.createBulkPosts(posts);

    res.status(201).json({
      success: true,
      message: "Posts inserted successfully",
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

// Get All Posts
exports.getPosts = async (req, res) => {
  try {
    const data = await PostService.getPosts();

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

// Get Post By Id
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await PostService.getPostById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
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

// Update Post
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await PostService.updatePost(id, req.body);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Post
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await PostService.deletePost(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.likePost = async (req, res) => {

  try {

    const { id } = req.params;

    const post = await PostService.likePost(id);

    if (!post) {

      return res.status(400).json({
        success: false,
        message: "Already liked",
      });

    }

    res.status(200).json({
      success: true,
      data: post,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

exports.unlikePost = async (req, res) => {

  try {

    const { id } = req.params;

    const post = await PostService.unlikePost(id);

    if (!post) {

      return res.status(400).json({
        success: false,
        message: "Already unliked",
      });

    }

    res.status(200).json({
      success: true,
      data: post,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};