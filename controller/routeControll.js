const { v4: uuidv4} = require('uuid')
const Users = require('../models/dbSchima')

const allUsers = async (req, res) => {
    try {
       const users = await Users.find();
       res.status(200).json(users) 
    } catch (error) {
       res.status(500).send(error.message)
    }
}
const oneUsers = async (req, res) => {
    try {
        const user = await Users.findOne({id:req.params.id});
        if(!user){
         res.status(404).send('user not found in database')
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const addUsers = async (req, res) => {
    try {
      const {name, username, email, age, experience} = req.body;
      if(!name || !username || !email || !age || !experience){
       return res.status(404).json({message:`must need to add name username email age experience `})
      }
      const newuser = new Users({
        id:uuidv4(),
        name:name,
        username:username,
        email:email,
        age:Number(age),
        experience:Number(experience)
      });
      await newuser.save();
      res.status(200).json(newuser);
    } catch (error) {
        res.status(500).send(error.message) 
    }
};

const updateUsers = async (req, res) => {
    try {
        const user = await Users.findOne({id:req.params.id});
        if(!user){
            res.status(404).send('user not found in yur database !')
        }
        if (req.body === '') {
            res.send('must need to update somthing like name username age and more !')
        }
        if(req.body.name){user.name = req.body.name;}
        if(req.body.username){user.username = req.body.username;}
        if(req.body.email){user.name = req.body.email;}
        if(req.body.age){user.age = Number(req.body.age);}
        if(req.body.experience){user.age = Number(req.body.experience);}
        await user.save();
        res.status(200).json(user);

    } catch (error) {
        res.status(500).send(error.message)
    }
}
const deleteUsers = async (req, res) => {
    try {
        const user = await Users.findOne({req:req.body.id});
        if(!user){res.status(404).send('user not found in your database !')}
        await Users.deleteOne({req:req.body.id});
        res.send('user deleted sucessfully form database')
        res.status(200).json(Users)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports = {allUsers, oneUsers, addUsers, updateUsers, deleteUsers};