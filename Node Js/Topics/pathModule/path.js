const path = require("path")

const filePath = "/Users/jeevankumar/Developer/Mern-Training/Node Js/user-management/server.js"

console.log(path.basename(filePath))
console.log(path.dirname(filePath))
console.log(path.extname(filePath))
console.log(path.resolve(__dirname,"upload"))
console.log(__dirname)
console.log(__filename)

// if we want to get local directory path with extra data 
const folderPath = path.resolve(__dirname,"uploads")
console.log(folderPath)
