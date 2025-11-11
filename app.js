const express = require('express');
const cors = require('cors');
const app = express();
const userRoute = require('./routes/routs');
const studentRoute = require('./routes/navber');
const bodyParser = require('body-parser')
require('./database/mongodb');


app.use(cors());
app.use(bodyParser.urlencoded ({extended:true}));
app.use(bodyParser.json());

app.use('/student', studentRoute);
app.get('/', (req, res) => {res.send('<h1>Server is running </h1>')});
app.use('/api/users', userRoute);

module.exports = app ;