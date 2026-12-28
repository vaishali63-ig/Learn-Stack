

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

const setRefreshCookie = (res,token)=>{
    const days = Number(process.env.REFRESH_TOKEN_EXPIRY_DAYS.trim("d")||7)
    res.cookie("refreshToken",token,{
        ...cookieOptions,
        maxAge: days * 24 * 60 * 60 * 1000
    })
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
        
        const passwordHash = await hashPassword(password);

        const [result] = await pool.query(
            `INSERT INTO users (name, email, password_hash, role)
            VALUES (?,?,?,'student')`,
            [name.trim(), trimmedEmail, passwordHash]
        );

        const user = {
            id: result.insertId,
            name: name.trim(),
            email: trimmedEmail,
            role: "student"
        }

        const session = await createSeason(user);

        setRefreshCookie(res,session.refreshToken)

        return res.status(201).json({
            message:"account created successfully",
            accessToken: session.accessToken,
            user
        });
  
    }catch(err){
        if(err.code === "ER_DUP_ENTRY"){
            return res.status(409).json({
                message: "Email already registered"
            })
        }   
        
        next(err);
 
    }                           
} 