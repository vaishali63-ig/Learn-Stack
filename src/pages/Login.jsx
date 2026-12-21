import { NavLink, useNavigate } from "react-router"
import image from "../assets/images/image.jfif"
import { useState } from "react"
const Login = ()=>{
    const [details,setDetails] = useState({
      userName:"",
      password:""
    })
    const [response,setResponse] = useState({
        message:"",
        status:"",
        output:""
    })
    const navigate = useNavigate()
    const handleSubmit = ()=>{
        try{

            if(details.userName.trim(" ")==""||details.password.trim(" ")==""){
                throw("all fields are required")
            }

            setResponse({
                message:"loading...",
                status:"loading"
            })

            localStorage.setItem("user",JSON.stringify({
                userName:details.userName
            }))

            navigate("/");

        }catch(err){
            setResponse({
                message:`${err?.message||err}`,
                status: "failed"
            })
        }
    }
    return (
                <div className="w-[100%] h-[100%] flex ">
             <div className="w-[60%] h-[100%] flex items-center justify-center">
                 <img className="w-[70%]" src={image} alt="" />
             </div>
             <div className="w-[40%] p-20">
                <p className="text-2xl text-center text-blue-500 font-semibold ">Welcome Back</p>

                <div className="rounded-lg w-[100%] flex flex-col py-10 gap-5 items-center">

                    <input onChange={(e)=>{setDetails((prev)=>{return{...prev,userName:e.target.value}})}} value={details.userName} type="text" placeholder="Enter Username" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input onChange={(e)=>{setDetails((prev)=>{return{...prev,password:e.target.value}})}} value={details.password} type="password" placeholder="Enter password" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <button onClick={handleSubmit} className="p-2 text-white bg-blue-500 rounded-lg text-lg font-semibold cursor-pointer" >SIGN IN</button>
                    {response.status=="failed"&&(
                        <p className="text-red-500 text-center">{response.message}</p>
                    )}
                </div>

                <p className="text-sm text-center">not have a account <NavLink to="/register" className="text-blue-500 underline">Signup</NavLink></p>
                
             </div>
        </div>
    ) 
}

export default Login