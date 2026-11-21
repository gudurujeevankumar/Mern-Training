const fs = require('fs');
const crypto = require("crypto")

const getallusersController = (req, res) => {
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
  res.json(users);
}

const createuserController = (req, res) => {
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));

  const newUser = {
    id: crypto.randomUUID(),
    ...req.body
  };

  users.push(newUser);
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

  res.json(newUser);
}

const profiledetailsController = (req, res) => {
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
  const user = users.find((u) => u.id == req.params.id);

  res.json(user);
}


const updateprofileController = (req, res) => {
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
  const index = users.findIndex((u) => u.id == req.params.id);

  users[index] = { ...users[index], ...req.body };
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

  res.json(users[index]);
}


const deleteprofileController = (req, res) => {
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
  const filteredUsers = users.filter((u) => u.id != req.params.id);

  fs.writeFileSync('users.json', JSON.stringify(filteredUsers, null, 2));

  res.json({ message: 'Deleted' });
}


const updateDetailsbyId = (req, res) => {
  
}
module.exports = { getallusersController, createuserController, profiledetailsController, updateprofileController, deleteprofileController, updateDetailsbyId }
