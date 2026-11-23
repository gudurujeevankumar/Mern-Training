const fs = require("fs")
const crypto = require("crypto")

//paths
const usersFilePath = "./data/users.json";

const getallusersController = (req,res)=>{
  try {
    const allUsers = JSON.parse(fs.readFileSync(usersFilePath, "utf-8"))
    res.status(200).json({data : allUsers})
  } catch (error) {
    res.status(400).json("somthing went wrong",error)
  }
}

const createUserController = (req,res) =>{
  try {
    const allUsers = JSON.parse(fs.readFileSync(usersFilePath, "utf-8"))
    const {username,age,gender,email} = req.body
    //validation
    allUsers.push({
      id : crypto.randomUUID(),
      username,
      age,
      gender,
      email
    })

    fs.writeFileSync(usersFilePath,JSON.stringify(allUsers,null,2))
    res.status(201).json(`new user ${username} was added successfully`)
  } catch (error) {
    res.status(400).json("somthing went wrong", error)
  }
}

const deleteUserByIdController =(req,res)=>{
  try {
    const allUsers = JSON.parse(fs.readFileSync(usersFilePath, "utf-8"))
    const { id } = req.params

    let newList = allUsers.filter(user => id != user.id)
    fs.writeFileSync(usersFilePath, JSON.stringify(newList, null, 2))
    res.status(200).json(`User having id : ${id} was deleted successfully`)
  } catch (error) {
    res.status(400).json("somthing went wrong", error)
  }
}

module.exports = { getallusersController, createUserController, deleteUserByIdController }
