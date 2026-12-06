const fs = require("fs");
const userPath = "./db/users.json";

const getAllUsers = () => {
  const allUsers = JSON.parse(fs.readFileSync(userPath, "utf-8"));
  return allUsers;
};

const isEmailExists = (email) => {
  const allUsers = getAllUsers();
  const result = allUsers.find((user) => user.email === email);
  return result ? true : false;
};

const insertUser = (newUser) => {
  try {
    const allUsers = getAllUsers();
    allUsers.push(newUser);
    fs.writeFileSync(userPath, JSON.stringify(allUsers,null,2));
    return true;
  } catch (error) {
    return false
  }
};

const findByEmail = (email) => {
  const allUsers = getAllUsers();
  const currentUser = allUsers.find((user) => user.email === email);
  return currentUser ? currentUser : null 
}

module.exports = { isEmailExists ,insertUser, findByEmail };
