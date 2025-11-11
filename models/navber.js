// models/Navbar.js - Single document Mongoose model for professional navbar

const mongoose = require('mongoose');
const { Schema } = mongoose;

const NavbarSchema = new Schema({
  logo: {
    text: { type: String, required: true },
    url: { type: String }
  },
  items: [
    {
      label: { type: String, required: true },
      href: { type: String, required: true },
      subitems: [
        {
          label: { type: String, required: true },
          href: { type: String, required: true }
        }
      ]
    }
  ],
  buttons: [
    {
      label: { type: String, required: true },
      href: { type: String, required: true },
      style: { type: String, enum: ['primary','secondary'], default: 'primary' }
    }
  ]
});

module.exports = mongoose.model('Navbar', NavbarSchema);