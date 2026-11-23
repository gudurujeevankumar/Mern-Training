const express = require("express");
const { getallusersController, createUserController, deleteUserByIdController } = require("./controllers/userControllers");
const { getAllPostsByUserIdController, createNewPostByUserId } = require("./controllers/postControllers");
const cors = require("cors")
const app = express();

app.use(express.json())
app.use(cors({
  origin : "*"
}))

app.get("/health",(req,res)=>{
  res.status(200).json({message: "Health is good"})
})

//--------- user APIs --------
app.get("/allusers", getallusersController)
app.post("/createuser", createUserController)
// app.get("/user/:id", getUserByIDController)
// app.put("/update/:id", updateUserByIdController)
app.delete("/delete/:id", deleteUserByIdController)

//--------- User Posts APIs ---------
app.get("/userposts/:userid", getAllPostsByUserIdController)
app.post("/createnewpost/:userid", createNewPostByUserId)


app.listen(8080,()=>{
  console.log("Server was running in the port 8080")
})
