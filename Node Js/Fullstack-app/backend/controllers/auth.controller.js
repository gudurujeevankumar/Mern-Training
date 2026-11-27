const path = require("path");
const randID = require("crypto").randomUUID;
const { findData, insertData, findById } = require("../utils/utils");
const { signToken, verifyToken } = require("../middlewares/authentication");

const usersPath = path.join(__dirname, "..", "db", "users.json");
const DEFAULT_AVATAR =
  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

const sanitizeUser = (user) => ({
  id: user.id,
  username: user.username,
  age: user.age,
  email: user.email,
  gender: user.gender,
  profile_url: user.profile_url || DEFAULT_AVATAR,
});

const registerController = (req, res) => {
  try {
    const { username, age, email, gender, password, profile_url } =
      req.body || {};

    if (!username || !age || !email || !gender || !password) {
      return res.status(400).json({ message: "Insufficient data" });
    }

    const allUsers = findData(usersPath);
    const isEmailExists = allUsers.find((user) => user.email === email);
    if (isEmailExists) {
      return res
        .status(409)
        .json({ message: "Email already registered, use another email" });
    }

    allUsers.push({
      id: randID(),
      username,
      age,
      email,
      gender,
      password,
      profile_url: profile_url || DEFAULT_AVATAR,
    });

    const result = insertData(usersPath, allUsers);
    if (!result) {
      return res.status(500).json({ message: "Failed to register" });
    }

    return res.status(201).json({
      message: `User with name: ${username} was registered successfully`,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const loginController = (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const allUsers = findData(usersPath);
    const user = allUsers.find((u) => u.email === email);

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = signToken({ userid: user.id });

    return res.status(200).json({
      message: `Login successful, welcome ${user.username}`,
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

const tokenVerifyController = (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

    const result = verifyToken(token);
    if (!result.valid) {
      return res.status(401).json({
        message:
          result.reason === "expired"
            ? "Your token is expired"
            : "Invalid token",
        status: false,
      });
    }

    const currentUser = findById(usersPath, result.decoded.userid);
    if (!currentUser) {
      return res
        .status(404)
        .json({ message: "User no longer exists", status: false });
    }

    return res.status(200).json({
      message: "Token verified",
      status: true,
      user: sanitizeUser(currentUser),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  registerController,
  loginController,
  tokenVerifyController,
};
