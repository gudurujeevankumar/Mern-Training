const JWT = require("jsonwebtoken")
const JWT_SECRET = process.env.JWT_SECRET

const authentication = async (req,res,next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1]
        if(!token) return res.status(400).json({message : "Token required"})
        
        JWT.verify(token,JWT_SECRET,(error,decoded)=>{
            if(error){
                if(error.name === "TokenExpiredError"){
                    return res.status(401).json({message : "token was expired",status : false})
                }
                if(error.name === "JsonWebTokenError"){
                    return res.status(401).json({message : "Malware token",status : false})
                }
            }
            req.userid = decoded.userid
            req.role = decoded.role
            // console.log(decoded.role,decoded.userid)
        })
        next()
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "Internal Server error"})
    }
}


module.exports = {authentication}