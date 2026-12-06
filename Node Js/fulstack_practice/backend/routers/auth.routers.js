const express = require('express')
const router = express.Router()
const { register_controller, login_controler } = require('../controllers/auth.controler')

router.post("/register",register_controller)
router.post("/login",login_controler)



module.exports = {router}