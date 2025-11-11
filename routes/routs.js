const express = require('express');
const route = express.Router();
const { allUsers, oneUsers, addUsers, updateUsers, deleteUsers } = require('../controller/routeControll');


route.get('/', allUsers);
route.get('/:id', oneUsers);
route.post('/', addUsers);
route.patch('/:id', updateUsers);
route.delete('/:id', deleteUsers);


module.exports = route ;