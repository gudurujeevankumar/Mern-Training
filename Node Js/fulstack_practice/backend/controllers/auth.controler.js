const crypto = require("crypto");
const { isEmailExists, insertUser, findByEmail } = require("../utils/utlis");

const register_controller = (req, res) => {
  try {
    const { name, age, email, password, gender } = req.body;
    if (!name || !age || !email || !password || !gender) {
      return res.status(400).json({ message: "Insufficient data" });
    }
    if (isEmailExists(email)) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const newUser = {
      id: crypto.randomUUID,
      name,
      age,
      email,
      password,
      gender,
    };

    const result = insertUser(newUser);
    if(!result){
        return res.status(500).json({message : "Something went wrong, user registration failed"})
    }
    return res.status(201).json({message : "User created successfully"})

  } catch (error) {
    return res.status(500).json({message : "Internal server error"})
  }
};

const login_controler = (req,res) =>{
    try {
        const {email, password } = req.body
        const result = isEmailExists(email)
        if(!result) {
            return res.status(404).json({message : "user not found"})
        }
        const currentUser = findByEmail(email)

        if(currentUser.password !== password){
            return res.status(400).json({message : "password incorrect"})
        }
        return res.status(200).json({message : "Login successful"})
    } catch (error) {
       return res.status(500).json({message : "Internal server error"}) 
    }
}

module.exports = { register_controller, login_controler };
