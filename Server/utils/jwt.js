const jwt = require("jsonwebtoken")

const generateAccessToken = (user)=>{
    return jwt.sign(
        {...user},
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRY||'15m'}
    );
}

const generateRefreshToken = (user)=>{
    return jwt.sign(
        {...user},
        process.env.JWT_REFRESH_SECRET,
        { expiresIn:process.env.REFRESH_TOKEN_EXPIRY_DAYS||'7d' }
    )
}

module.exports = {
    generateAccessToken,
    generateRefreshToken
}