const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const authenticate = async (req, res, next)=>{
    try{
       const authorization = req.headers.authorization;

       if(!authorization?.startsWith("Bearer ")){
        return res.status(401).json({
            message: "Authenication required"
        });
       }

       const token = authorization.split(" ")[1]

       const decoded = jwt.verify(
        token,
        process.env.JWT_ACCESS_SECRET
       )

       const [users] = await pool.query(
        `SELECT id, name, email, role FROM users
         WHERE id = ?`,
         [decoded.id]
       )

       const user =users?.[0];

       if(!user){
        return res.status(401).json({
            message: "Invalid or inactive account"
        });
       }

       req.user = user;
       next();

    }catch(err){
        next(err)
    }
}

module.exports = authenticate;