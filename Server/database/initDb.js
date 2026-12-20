const db = require("../config/db")

const initDb = async ()=>{
    try{

        console.log("initialising database");
        await db.query(`
            
            CREATE TABLE IF NOT EXISTS users (

            id BIGINT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `)

        console.log("databse table created successfully")

    }catch(err){
        throw err
    }
}

module.exports = initDb