const http = require("http")
const fs = require("fs")

function isPswValidate(password){
  let pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&]).{8,}$/
  return pattern.test(password)
}

const server = http.createServer((req, res) => {

  // ------------------ Get All users --> GET -----------------
  if (req.method === "GET" && req.url === "/allusers") {
    let data = fs.readFileSync("users.json", "utf8");
    res.end(data)
  }



  //------------------ Add new user --> POST ------------------
  if (req.method === "POST" && req.url === "/adduser") {
    let data = ""

    req.on("data", (chunck) => {
      data += chunck.toString()
    })

    req.on("end", () => {
      const newUser = JSON.parse(data)
      let allUsers = JSON.parse(fs.readFileSync("users.json", "utf8"))

      newUser.id = String(Date.now() + Math.floor(Math.random() * 100))

      const emailExists = allUsers.find(user => user.email === newUser.email)

      if (emailExists) {
        return res.end("email is already used")
      }
      if(!isPswValidate(newUser.password)){
        return res.end("Please enter valid password")
      }

      if(!newUser.email.endsWith("@gmail.com")){
        return res.end("Please enter valid email")
      }
        allUsers.push(newUser)
        fs.writeFileSync("users.json", JSON.stringify(allUsers, null, 2));
        res.end("Data added successfully..")
    })
  }

  // ------------------ Update User ------------------
  else if (req.method === "PUT" && req.url.startsWith("/updateuser/")) {
    const id = req.url.split("/")[2]

    let body = ""
    req.on("data", (chunck) => {
      body += chunck.toString()
    })

    req.on("end", () => {
      let newData = JSON.parse(body)
      let allusers = JSON.parse(fs.readFileSync("./users.json", "utf8"))
      let userid = allusers.find(ele => ele.id === id)
      if (!userid) {
        return res.end("User Not found")
      }

      let isEmailExists = allusers.find(ele => ele.id !== id && ele.email === newData.email)
      if (isEmailExists) {
        return res.end("Email already exist")
      }

      if (!newData.email.endsWith("@gmail.com")) {
        return res.end("@gmail.com is mandatory")
      }

      if (!isPswValidate(newData.password)) {
        return res.end("Password is not valid")
      }

      allusers.splice(allusers.indexOf(userid), 1, newData)
      fs.writeFileSync("./users.json", JSON.stringify(allusers, null, 2))

      res.write(" user updated successfully...")
      res.end()

    })

  }

  // ------------------ Delete User ------------------
  else if(req.method === "DELETE" && req.url.startsWith("/deleteuser/")){
    const id = req.url.split("/")[2]
    let allUser = JSON.parse(fs.readFileSync("users.json","utf8"))

    let isValidId = allUser.find(user => user.id == id)
    if(!isValidId){
      return res.end("Enter valid id")
    }
    allUser = allUser.filter(user => user.id !== id)
    fs.writeFileSync("users.json",JSON.stringify(allUser,null,2));
    res.end("User delete successfully")
  }
})

server.listen(8080, () => {
  console.log("Server is running on port 8080");
})
