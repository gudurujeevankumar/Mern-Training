const path = require("path");
const crypto = require("crypto");
const {
  findData,
  insertData,
  findById,
  updateById,
  deleteById,
} = require("../utils/utils");

const postsPath = path.join(__dirname, "..", "db", "post.json");
const usersPath = path.join(__dirname, "..", "db", "users.json");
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

const createPost = (req, res) => {
  try {
    const userID = req.userID;
    const { title, location, image, caption } = req.body || {};

    if (!title || !location || !image || !caption) {
      return res.status(422).json({ message: "Insufficient data" });
    }

    const currentUser = findById(usersPath, userID);
    if (!currentUser) {
      return res
        .status(401)
        .json({ message: "Please login again to create a post" });
    }

    const allPosts = findData(postsPath);
    const newPost = {
      id: crypto.randomUUID(),
      title: title.trim(),
      location: location.trim(),
      image: image.trim(),
      caption: normalizeCaption(caption),
      userID,
      username: currentUser.username,
      user_profile: currentUser.profile_url || DEFAULT_AVATAR,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    allPosts.push(newPost);
    const result = insertData(postsPath, allPosts);
    if (!result) {
      return res.status(500).json({ message: "Failed to create post" });
    }

    return res
      .status(201)
      .json({ message: "Post created successfully", newPost });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const fetchAllPosts = (req, res) => {
  try {
    const userID = req.userID;
    const allPosts = findData(postsPath);
    const userPost = allPosts.filter((post) => post.userID === userID);

    return res.status(200).json({
      message: "All posts",
      userPost,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updatePost = (req, res) => {
  try {
    const userID = req.userID;
    const { id } = req.params;
    const { title, location, image, caption } = req.body || {};

    const currentPost = findById(postsPath, id);
    if (!currentPost) {
      return res.status(404).json({ message: "Unable to find post" });
    }

    if (currentPost.userID !== userID) {
      return res
        .status(403)
        .json({ message: "You are not allowed to edit this post" });
    }

    if (!title?.trim() || !location?.trim() || !image?.trim()) {
      return res
        .status(422)
        .json({ message: "Title, location, and image URL are required" });
    }

    const updatedPost = {
      ...currentPost,
      title: title.trim(),
      location: location.trim(),
      image: image.trim(),
      caption:
        caption !== undefined ? normalizeCaption(caption) : currentPost.caption,
      updatedAt: new Date().toISOString(),
    };

    const result = updateById(postsPath, id, updatedPost);
    if (!result) {
      return res.status(500).json({ message: "Failed to update post" });
    }

    return res
      .status(200)
      .json({ message: "Post updated successfully", updatedPost });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const deletePost = (req, res) => {
  try {
    const userID = req.userID;
    const { id } = req.params;

    const currentPost = findById(postsPath, id);
    if (!currentPost) {
      return res.status(404).json({ message: "Unable to find the post" });
    }

    if (currentPost.userID !== userID) {
      return res
        .status(403)
        .json({ message: "You are not allowed to delete this post" });
    }

    const result = deleteById(postsPath, id);
    if (!result) {
      return res.status(500).json({ message: "Failed to delete post" });
    }

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { createPost, fetchAllPosts, updatePost, deletePost };
