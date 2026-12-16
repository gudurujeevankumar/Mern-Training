const { registeration_controller, login_controller, update_user_controller } = require("../controllers/auth.controllers")
const { authentication } = require("../middelwares/authentication")
const auth_router = require("express").Router()

// Authentication Routers
auth_router.post("/register",registeration_controller)
auth_router.post("/login",login_controller)
auth_router.put("/updateuser",authentication,update_user_controller)




module.exports = { auth_router }