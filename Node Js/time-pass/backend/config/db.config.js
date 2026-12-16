const mongoose = require("mongoose")

const connectdb = () =>{
    try {
        const DB_URI = process.env.MONGODB_URI
        mongoose.connect(DB_URI)
        console.log("DB connected successfully...")
    } catch (error) {
        console.log("DB connection failed!")
    }
}

module.exports = {connectdb}