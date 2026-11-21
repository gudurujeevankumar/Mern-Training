const express = require('express');
const { getallusersController, createuserController, profiledetailsController, updateprofileController, deleteprofileController, updateDetailsbyId } = require('./controllers/filesystemControlle');

const app = express();
app.use(express.json());

// 1. Get all users
app.get('/allusers', getallusersController);

// 2. Create user with auto-generated id
app.post('/createuser', createuserController);

// 3. Get individual user with id
app.get('/profile/:id', profiledetailsController);

// 4. Update individual user with id
app.put('/updateprofile/:id', updateprofileController);

// 5. Delete user with id
app.delete('/deleteprofile/:id', deleteprofileController);

// 6. Patch user with id (update some part
app.patch('/updatedetails/:id',updateDetailsbyId);

app.listen(8080, () => {
  console.log('Server started on port 8080');
});
