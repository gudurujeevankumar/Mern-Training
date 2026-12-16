const mongoose = require("mongoose")
const { users_schema } = require("../schemas/users.schema")

const USER_MODEL = mongoose.model("user",users_schema)


module.exports = {USER_MODEL}