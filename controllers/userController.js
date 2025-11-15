

import User from "../models/User.js";
import bcrypt frpm 'bcrypt'
//controller for user registration
//POST : /api/users/register

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        
        //check if required fields are present
        if (!name || !email || !password) {
            return res.status(400).json({message: 'Missing required fields'})
        }

        //check if user already exists
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({message: 'User already exists'})
        }

        //create new user
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            name, email, password: hashedPassword
        })
    } catch (error) {
        
    }
}