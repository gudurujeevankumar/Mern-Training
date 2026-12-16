const JWT_SECRET = process.env.JWT_SECRET
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const JWT = require("jsonwebtoken")
const { USER_MODEL } = require("../models/models")

const registeration_controller = async (req,res) =>{
    try {
        const {username, age, email, password, gender} = req.body

        const hashed_password =await bcrypt.hash(password,10)

        const newUser = {
            username,
            age,
            email,
            password : hashed_password,
            gender
        }

        const user =await USER_MODEL.create(newUser)
        console.log(user)
        await user.save()

        res.status(201).json({message : "Registeration successfull",data : user})
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "Internal Server error"})
    }
}


const login_controller = async (req,res) =>{
    try {
        const {email, password} = req.body
        const current_user = await USER_MODEL.findOne({email})

        if(!current_user) return res.status(404).json({message : "user not found"})
        
        const result = await bcrypt.compare(password, current_user.password)
        if(!result) return res.status(400).json({message : "Invalid Credentials"})
        
        const token = JWT.sign({userid : current_user._id,role : current_user.role},JWT_SECRET,{expiresIn : 60*60})
        res.status(200).json({message : "Login successfull",token})
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "Internal Server error"})
    }
}


const update_user_controller = async (req,res) =>{
    try {
        const userid = req.userid
        const newData = req.body
        for(const key in newData){
            if(!newData[key]) return res.status(400).json({message : "Insufficient data"})
        }
        
        const updatedUser = await USER_MODEL.findByIdAndUpdate(userid,newData,{new : true})
        if(!updatedUser) return res.status(400).json({message : "updation failed"})
        
        res.status(200).json({message : "profile update successfull",updatedUser})
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "Internal Server error"})
    }
}

module.exports = {registeration_controller, login_controller, update_user_controller}