const mongoose = require('mongoose');

const schima = mongoose.Schema({
    id:{
        type:String,
        require:true,
    },
    name:{
        type:String,
        require:true
    },
    username:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    age:{
        type :Number,
        require:true
    },
    experience:{
        type :Number,
        require:true
    },
    madeOn:{
        type:String,
        default: () => {
            const now = new Date();
            return now.toLocaleString('en-US', { 
              hour12: true, 
              year: 'numeric', 
              month: '2-digit', 
              day: '2-digit', 
              hour: '2-digit', 
              minute: '2-digit' 
            });
          }
    }
})

module.exports = mongoose.model('user', schima);