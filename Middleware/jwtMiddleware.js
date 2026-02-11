const jwt = require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwtMiddleware")

    const token = req.headers['authorization'].split(" ")[1]

    if(token){

        try {

            const jwtResponse = jwt.verify(token,process.env.jwt_password )
            req.userId=jwtResponse.userId
            next()
            
        } catch (error) {
            res.status(401).json("Authorixation failed...please login")
        }

    }
    else{
        res.status(404).json("Authorization failed... token is missing")
    }
}

module.exports = jwtMiddleware