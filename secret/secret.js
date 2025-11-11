//  All secret key confile are in this file 
require('dotenv').config();

const secret = {
    port:process.env.PORT,
    mongodb:process.env.MONGODB_URL,
    cloudinaryName:process.env.CLOUD_NAME,
    cloduinaryApiKey:process.env.API_KEY,
    cloduinaryApiSecretKey:process.env.API_SECRET,
    jsonWebTokenSecretKey:process.env.JWT_SECRET,
}

module.exports = secret ;