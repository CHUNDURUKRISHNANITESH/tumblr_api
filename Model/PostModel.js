const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },

    username: {
      type: String,
      required: true,
    },

    profile: {
      type: String,
      required: true,
    },

    postImage: {
      type: String,
      required: true,
    },

    caption: {
      type: String,
      required: true,
    },

    likes: {
      type: Number,
      required: true,
      default: 0,
    },
    liked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("posts", postSchema);