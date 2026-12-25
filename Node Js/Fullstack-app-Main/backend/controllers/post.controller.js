const mongoose = require("mongoose");
const POST_MODEL = require("../models/post.model");
const USER_MODEL = require("../models/user.model");

const DEFAULT_AVATAR =
  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

const normalizeCaption = (caption) => {
  if (Array.isArray(caption)) {
    return caption.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof caption === "string") {
    return caption
      .split(/\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const createPost = async (req, res) => {
  try {
    const userID = req.userID;
    const { title, location, image, caption } = req.body || {};

    if (!title || !location || !image || !caption) {
      return res.status(422).json({ message: "Insufficient data" });
    }

    if (!mongoose.Types.ObjectId.isValid(userID)) {
      return res
        .status(401)
        .json({ message: "Please login again to create a post" });
    }

    const currentUser = await USER_MODEL.findById(userID);
    if (!currentUser) {
      return res
        .status(401)
        .json({ message: "Please login again to create a post" });
    }

    const newPost = await POST_MODEL.create({
      title: title.trim(),
      location: location.trim(),
      image: image.trim(),
      caption: normalizeCaption(caption),
      userID,
      username: currentUser.username,
      user_profile: currentUser.profile_url || DEFAULT_AVATAR,
    });

    return res
      .status(201)
      .json({ message: "Post created successfully", newPost });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const fetchAllPosts = async (req, res) => {
  try {
    const userID = req.userID;
    if (!mongoose.Types.ObjectId.isValid(userID)) {
      return res.status(401).json({ message: "Invalid user session" });
    }

    const userPost = await POST_MODEL.find({ userID });

    return res.status(200).json({
      message: "All posts",
      userPost,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updatePost = async (req, res) => {
  try {
    const userID = req.userID;
    const { id } = req.params;
    const { title, location, image, caption } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Unable to find post" });
    }

    const currentPost = await POST_MODEL.findById(id);
    if (!currentPost) {
      return res.status(404).json({ message: "Unable to find post" });
    }

    if (currentPost.userID.toString() !== userID) {
      return res
        .status(403)
        .json({ message: "You are not allowed to edit this post" });
    }

    if (!title?.trim() || !location?.trim() || !image?.trim()) {
      return res
        .status(422)
        .json({ message: "Title, location, and image URL are required" });
    }

    const updatedPost = await POST_MODEL.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        location: location.trim(),
        image: image.trim(),
        caption:
          caption !== undefined
            ? normalizeCaption(caption)
            : currentPost.caption,
      },
      { new: true }
    );

    return res
      .status(200)
      .json({ message: "Post updated successfully", updatedPost });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const deletePost = async (req, res) => {
  try {
    const userID = req.userID;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Unable to find the post" });
    }

    const currentPost = await POST_MODEL.findById(id);
    if (!currentPost) {
      return res.status(404).json({ message: "Unable to find the post" });
    }

    if (currentPost.userID.toString() !== userID) {
      return res
        .status(403)
        .json({ message: "You are not allowed to delete this post" });
    }

    await POST_MODEL.findByIdAndDelete(id);

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { createPost, fetchAllPosts, updatePost, deletePost };
