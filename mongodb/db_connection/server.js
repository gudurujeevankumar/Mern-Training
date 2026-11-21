const connectDB = require("./config/db")


async function connection(){

  const db = await connectDB()
  const collection = await db.createCollection("products")

  const product = await collection.insertOne({
    name:"iphone 11",
    price: 23000
  })
  console.log(product)
}

connection()
