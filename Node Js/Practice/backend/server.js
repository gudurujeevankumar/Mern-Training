const express = require("express")
const cors = require("cors")

const { getUsers, registerUser, loginUser } = require("./controllers/userController")
const app = express()

app.use(express.json())
app.use(cors({
  origin : "*",
}))


// Health check Route
app.get("/health",(req,res)=>{
  res.status(200).json({message : "Server health is good"})
})


// Routes !
app.get("/allusers",getUsers)

//register
app.post("/register",registerUser)

// login
app.post("/login",loginUser)

app.listen(8080,()=>{
  console.log("server was running in the port number 8080")
})

