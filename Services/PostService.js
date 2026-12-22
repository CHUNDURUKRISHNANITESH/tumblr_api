const Post = require("../Model/PostModel");

exports.createPost = async (data) => {
  return await Post.create(data);
};

exports.createBulkPosts = async (posts) => {
  return await Post.insertMany(posts);
};

exports.getPosts = async () => {
  return await Post.find();
};

exports.getPostById = async (id) => {
  return await Post.findOne({ id });
};

exports.updatePost = async (id, data) => {
  return await Post.findOneAndUpdate(
    { id },
    data,
    {
      new: true,
    }
  );
};

exports.deletePost = async (id) => {
  return await Post.findOneAndDelete({ id });
};

exports.checkPostExists = async (id) => {
  return await Post.findOne({ id });
};

// Like

exports.likePost = async (id) => {

  return await Post.findOneAndUpdate(
    {
      id,
      liked: false,
    },
    {
      $set: {
        liked: true,
      },
      $inc: {
        likes: 1,
      },
    },
    {
      new: true,
    }
  );

};

// Unlike

exports.unlikePost = async (id) => {

  return await Post.findOneAndUpdate(
    {
      id,
      liked: true,
    },
    {
      $set: {
        liked: false,
      },
      $inc: {
        likes: -1,
      },
    },
    {
      new: true,
    }
  );

};