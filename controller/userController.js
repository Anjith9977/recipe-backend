const users = require('../model/userModal')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


exports.registerUserController = async (req, res) => {
    console.log("inside registerUserController")

    const { name, email, password } = req.body

    try {

        const existingUser = await users.findOne({ email })

        if (existingUser) {
            res.status(409).json("user already exist")
        }
        else {
            const encryptedPassword = await bcrypt.hash(password, 10)
            const newUser = users({ name, email, password: encryptedPassword })
            await newUser.save()
            res.status(200).json(newUser)
        }

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.loginUserController = async (req, res) => {
    console.log("inside loginUserController")

    const { email, password } = req.body

    try {

        const existingUser = await users.findOne({ email })
        console.log(existingUser)
        if (existingUser) {

            const isPassword =await bcrypt.compare(password,existingUser.password)

            if (isPassword) {

                const token = jwt.sign({userId:existingUser._id},process.env.jwt_password )
                res.status(200).json({user:existingUser,token})
                
            }
            else {
                res.status(404).json("password incorrect")
            }
        }
        else {
            res.status(400).json("user not found")
        }

    } catch (error) {
        res.status(500).json(error)
     
        
    }
}

exports.updateUserController=async(req,res)=>{
    console.log("inside updateUserController")

    const {profile} = req.body
    const userId = req.userId

    try {

        const existingUser = await users.findById({_id:userId})
        existingUser.profile = profile
        await existingUser.save()
        res.status(200).json(existingUser)
        
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAllUserController=async(req,res)=>{
    console.log("inside getAllUserController")

    try {

        const userList = await users.find({role:"user"})
         res.status(200).json(userList)
        
    } catch (error) {
         res.status(500).json(error)
    }
}

