const mongoose = require("mongoose")

const users_schema = new mongoose.Schema({
    username : {
        type: String,
        required : [true,"user name required"]
    },
    age : {
        type : Number,
        required : [true, "age required"]
    },
    email : {
        type : String,
        required : [true, "email required"],
        unique : [true, "email must be unique"]
    },
    password : {
        type : String,
        require : [true, "password required"]
    },
    gender : {
        type : String,
        required : [true, "gender required"]
    },
    role : {
        type : String,
        default : "user",
        enum : ["user" , "admin" , "super-admin"]
    }
})

module.exports = { users_schema }