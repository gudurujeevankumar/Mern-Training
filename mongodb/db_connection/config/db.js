const mongodb = require("mongodb").MongoClient

const mongodb_url = "mongodb://localhost:27017/"

const connectDB = async () =>{
  try {
    await mongodb.connect(mongodb_url)
    console.log("Connection successfull")
    const db = client.db("blinkit");
  } catch (error) {
    console.log(error)
  }
}

module.exports = connectDB
