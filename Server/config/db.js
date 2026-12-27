const mysql = require ("mysql2/promise")
require("dotenv").config()
const fs = require("fs");
const path = require("path")

const pool = mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    port:process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit:0,
    connectTimeout: 20000,
    ssl:{
        ca:fs.readFileSync(
            path.join(__dirname,"../cert/isrgrootx1.pem")
        ),
        rejectUnauthorized:true
    }
})

module.exports = pool