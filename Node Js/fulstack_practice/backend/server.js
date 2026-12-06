const express = require("express")
const { router } = require("./routers/auth.routers")
const { findByEmail } = require("./utils/utlis")
const app = express()

app.use(express.json())

app.get("/health",(req,res)=>{
    res.status(200).json({message : "Server health is okay"})
})

app.use("/v1",router)


app.listen(8080,()=>{
    console.log("Server was running on 8080")
})

