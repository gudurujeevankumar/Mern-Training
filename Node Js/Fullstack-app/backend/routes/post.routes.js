const express = require("express");
const {
  createPost,
  fetchAllPosts,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");

const postRoute = express.Router();

postRoute.post("/createpost", createPost);
postRoute.get("/allpost", fetchAllPosts);
postRoute.put("/updatepost/:id", updatePost);
postRoute.delete("/deletepost/:id", deletePost);

module.exports = { postRoute };
