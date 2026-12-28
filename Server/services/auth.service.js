const crypto = require("crypto")
const pool = require("../config/db")

const {
    generateAccessToken,
    generateRefreshToken
} = require("../utils/jwt");

const hashToken = (token)=>{
    return crypto.createHash("sha256").update(token).digest("hex");
}

const saveRefreshToken = async (userId, token, connection=pool)=>{
  const days = Number(process.env.REFRESH_TOKEN_EXPIRY_DAYS.trim("d")||7);

  await connection.query(
    `INSERT INTO refresh_tokens 
    (user_id, token_hash, expires_at)
    VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? DAY))`,
    [userId, hashToken(token), days]
  );
};

const createSeason = async (user) =>{
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    await saveRefreshToken(user.id,refreshToken);

    return {accessToken,refreshToken};
}

const rotateRefreshToken = async (oldToken, userId)=>{
    const connection = await pool.getConnection();
    try{

        await connection.beginTransaction();

        const oldHash = hashToken(oldToken);

        const [tokens] = await connection.query(
            `SELECT id FROM refresh_tokens
            WHERE user_id = ?
            AND token_hash = ?
            AND revoked_at is NULL
            AND expires_at > NOW()
            FOR UPDATE`,
            [userId,oldHash]
        );

        if(!tokens.length){
            await connection.rollback();
            return null
        }

        await connection.query(
            `UPDATE refresh_tokens
            SET revoked_at = NOW()
            WHERE id = ?`,
            [tokens[0].id]
        );

        const [users] = await connection.query(
            `SELECT id, name, email, role, is_active
            FROM users WHERE id = ?`,
            [userId]
        )

        const user = users[0];

        if(!user||!user.is_active){
            await connection.rollback();
            return null
        }

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        await saveRefreshToken(user.id,refreshToken,connection);
        await connection.commit();

        return{
            accessToken,
            refreshToken
        };
    }catch(err){
        await connection.rollback();
        throw err
    }finally {
        connection.release();
    }
}

module.exports = {
    hashToken,
    saveRefreshToken,
    createSeason,
    rotateRefreshToken
}
