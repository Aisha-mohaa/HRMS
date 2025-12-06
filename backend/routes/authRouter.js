
const express = require("express")
const router = express.Router()
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const user = require("../models/userModel")

//register

router.post("/register", async (req, res)=>{
    try{
        const {name, email, password, role}= req.body;

        //check email
        const exists = await user.findOne({email})
        if(exists) return res.status(400).json({message :"Email already in use"})

            ///password

            const hashedPassword = await bcrypt.hash(password, 10);

            //create new user

            const user = await user.create({
                name,
                email,
                password : hashedPassword,
                role,

            })
            res.status(201).json({
                message: "User registered successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                }
            })

    }  catch (error){
        res.status(500).json({massege: error.massege})
    }
});

//Login

router.post("/LogIn", async (req, res)=>{
    try {
        const {email, password} = req.body;

        //check user exists

        const user = await user.findOne({email})
        if(!user)
            return res.status(400).json({message : "invalid email"});

        //compare password

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)
            return res.status(400).json({massage: "Invalid email or password"})
          
        //JWT

        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
            
        )

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email : user.email,
                role: user.role,

            }
        })

    } catch (err){
     res.status(500).json({ message: err.message });

    }
})

module.exports = router