const mongoose = require('mongoose');
const secret = require('../secret/secret')

const myDatabase = secret.mongodb;
mongoose.connect(myDatabase).then(() => {
    console.log(`database is connected`);
}).catch((error)=>{
    console.log(error.message);
    process.exit(1); 
});