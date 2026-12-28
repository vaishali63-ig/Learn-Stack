const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const initDb = require("./database/initDb");
require("dotenv").config();
const app = express();

const cookieParser = require("cookie-parser")
const authRoutes = require("./routes/auth.routes")

app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
)

app.use(express.json({limit: "10kb"}));
app.use(cookieParser());

app.get("/hello",(req,res)=>{
  res.json({status:"OK"})
})

app.use("/api/auth",authRoutes);

app.use((err,req,res,next)=>{
  console.log(err);
  res.status(500).json({
    message: "server error",
    error:err
  })
})

app.get("/",async (req,res)=>{
  try{

    const [result]= await pool.query("SELECT 1 as test");
    console.log("Query_Result",result)
    res.json({
        result:result
    })

  }catch(err){
    console.error(err);
    res.status(500).json({
        error: `${err?.message||err}`
    })
  }
})

const startServer = async ()=>{

//await initDb();

const connection = await pool.getConnection();
console.log("MYSQL Connected Successfully")
connection.release();

app.listen(process.env.PORT||5000,()=>{
    console.log("server is running on port ", process.env.PORT||5000)
})

}

startServer();