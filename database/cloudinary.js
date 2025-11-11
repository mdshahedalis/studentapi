const cloudinary = require('cloudinary').v2;
const secret = require('../secret/secret')

cloudinary.config({
    cloud_name:secret.cloudinaryName,
    api_key:secret.cloduinaryApiKey,
    api_secret:secret.cloduinaryApiSecretKey, 
});

module.exports = cloudinary ;