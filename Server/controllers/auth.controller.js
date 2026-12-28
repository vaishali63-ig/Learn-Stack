

const pool = require("../config/db")
const {
    hashPassword,
    comparePassword
} = require("../utils/password")

const {
    createSeason,
    rotateRefreshToken,
    hashToken
} = require("../services/auth.service");

const jwt = require("jsonwebtoken");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: "/api/auth"
}

exports.signup = async (req,res,next)=>{
    try{
        const { name, email, password } = req.body;

        if(!name||!email||!password){
            return res.status(400).json(
                {
                    message:"name, email and password are required"
                }
            )
        }

        if(password.length<8){
            return res.status(400).json(
                {
                    message:"password must contain atliest 8 characters"
                }
            )
        }

        const trimmedEmail = email.trim(" ").toLowerCase();

        const [existing] = await pool.query(
            `
            SELECT * FROM users WHERE email = ?  

            `,
            [trimmedEmail]          
        ) 
    
        if(existing.length){
            return res.status(409).json({ 
                message:"Email alßready registered" 
            });  
        }              
  
    }catch(err){       
 
    }                           
}  