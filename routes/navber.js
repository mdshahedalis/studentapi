const express = require('express');
const { getNavbar, createNavbar, updateNavbar } = require('../controller/navber');
const accessCode = require('../middleware/accessCode');
const router = express.Router();

router.get('/api/navbar',accessCode, getNavbar);
router.post('/api/navbar',accessCode, createNavbar);
router.put('/api/navbar', accessCode, updateNavbar);

module.exports = router;