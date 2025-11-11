// controllers/navbarController.js - Professional controller for Navbar

const Navbar = require('../models/navber');


exports.getNavbar = async (req, res) => {
  try {
    const navbar = await Navbar.findOne();
    if (!navbar) return res.status(404).json({ message: 'Navbar not found' });
    res.json(navbar);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create navbar
exports.createNavbar = async (req, res) => {
  try {
    const navbar = new Navbar(req.body);
    await navbar.save();
    res.json(navbar);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update navbar
exports.updateNavbar = async (req, res) => {
  try {
    const navbar = await Navbar.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(navbar);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};