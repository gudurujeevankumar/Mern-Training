const fs = require("fs")
const randomID = require("crypto").randomUUID
const { getData } = require("../utils/utils")
const filePath = "./data/users.json"


const getUsers = (req, res) => {
  try {
    const usersData = getData(filePath)
    res.status(200).json({ data: usersData })
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error })
  }
}

const registerUser = (req, res) => {
  try {
    const { name, email, age, gender, password } = req.body
    const usersData = getData(filePath)

    //validation (checking is there any empty fields)
    if (!email || !name || !age || !gender || !password) {
      return res.status(400).json({ message: "Insufficient data !" })
    }

    // Checking weather the email already exists or not
    const isEmailExists = usersData.find(user => user.email === email)
    if (isEmailExists) {
      return res.status(400).json({ message: "Email already exist please use another email!" })
    }

    //checking password is greater than 8 characters
    if (password.length < 8) {
      return res.status(400).json({ message: "Enter valid password with more than 8 characters" })
    }

    const newUser = {
      id: randomID(),
      name,
      age,
      gender,
      email,
      password,
      isLogin: false,
      dateOfCreation: Date()
    }

    usersData.push(newUser)

    fs.writeFileSync(filePath, JSON.stringify(usersData, null, 2))
    return res.status(201).json({
      message: `User registration successfully having the name : ${name}`
    })

  } catch (error) {
    res.status(500).json({ message: "Something went wrong please try again", error: error.message })
  }
}

const loginUser = (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required!" })
    }

    const usersData = getData(filePath)

    const existingUser = usersData.find(user => user.email === email)
    if (!existingUser) {
      return res.status(400).json({ message: "Please enter valid email !" })
    }

    if (existingUser.password !== password) {
      return res.status(400).json({ message: "Please enter valid password !" })
    }

    res.status(200).json({ message: true })

  } catch (error) {
    res.status(500).json({ message: "Something went wrong please try again", error: error.message })
  }
}


module.exports = { getUsers, registerUser, loginUser }
