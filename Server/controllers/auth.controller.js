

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

exports.login = async (req,res,next) =>{
    try{

        const {email,password} = req.body;

        if(!email||!password){
            return res.status(400).json({
                message: "email and password are required"
            })
        }

        const users = await pool.query(
            `SELECT * FROM users
            WHERE email = ?`,
            [email.trim().toLowerCase()]
        )

        const user = users[0];

        const isPasswordEqual = !user || await comparePassword(password,user.passwordHash)

        if(!user || !isPasswordEqual){
            return res.status(401).json({
                message: "invalid email or password"
            })
        }

        if (!user.is_active){
            return res.status(403).json({
                message: "your account is disabled"
            })
        }

        const session = await createSeason(user);

        setRefreshCookie(res, session.refreshToken);

        delete user.password_hash;
        delete user.is_active;

        return res.json({
            message: "Login successfull",
            accessToken: session.accessToken,
            user
        });


    }catch(err){
        next(err)
    }
}

exports.logout = async(req, res, next) => {

    try{

        const token = req.cookies.refreshToken;

        if(token){
            await pool.query(
                `UPDATE refresh_tokens
                set revoked_at = NOW()
                WHERE token_hash = ?
                AND revoked_at IS NULL`,
                [hashToken(token)]
            );
        }

        res.clearCookie("refreshToken",cookieOptions);

        return res.json({
            message: "Logout successfully"
        })

    }catch(err){
        next(err)
    }

}

exports.check = async(req,res,next) =>{
    return res.status(200).json({
        ...req.user
    })
}