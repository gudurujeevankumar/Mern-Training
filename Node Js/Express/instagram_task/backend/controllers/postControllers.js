const fs = require("fs")
const crypto = require("crypto")

const postsFilePath = "./data/posts.json"

const getAllPostsByUserIdController = (req, res) => {
  try {
    const userid = req.params.userid
    const postData = JSON.parse(fs.readFileSync(postsFilePath, "utf-8"))
    const userPosts = postData.filter(post => post.userid == userid)
    res.status(200).json(userPosts);
  } catch (error) {
    res.status(400).json("somthing went wrong", error)
  }
}

const createNewPostByUserId = (req, res) => {
  try {
    const { title, loc, img_url, hashtags } = req.body
    const userid = req.params.userid
    const allPostData = JSON.parse(fs.readFileSync(postsFilePath, "utf-8"))
    const newPost = {
      id: crypto.randomUUID(),
      title,
      loc,
      img_url,
      hashtags,
      time: Date(),
      userid
    }
    allPostData.push(newPost);
    fs.writeFileSync(postsFilePath, JSON.stringify(allPostData, null, 2))
    res.status(201).json({message : `New post was published by : ${userid}`})
  } catch (error) {
    res.status(400).json("somthing went wrong", error)
  }
}


module.exports = { getAllPostsByUserIdController, createNewPostByUserId }
