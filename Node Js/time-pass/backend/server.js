require("dotenv").config();
const express = require("express");
const { connectdb } = require("./config/db.config");
const { auth_router } = require("./routers/auth.routes");
const app = express()
app.use(express.json())
// data base connection
connectdb()

// health check API
app.get("/health",(req,res)=>{
    res.status(200).json({message : "server health is ok"})
})

// Auth routes
app.use("/auth",auth_router)


// Server Port
const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`server is running in ${PORT}`)
})