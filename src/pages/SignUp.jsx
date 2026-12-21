import { NavLink, useNavigate } from "react-router";
import image from "../assets/images/Image.jfif"
import { useState } from "react";
const Register = ()=>{

    const [details,setDetails] = useState({
        email:"",
        userName:"",
        password:"",
        confirmPassword:""
    })
    const [response,setResponse] = useState({
        message:"",
        status:"",
        output:""
    })

    const navigate = useNavigate();

    const HandleSubmit = async ()=>{
        setResponse({
            message:"loading...",
            status:"loading"
        })
        try{

            if(details.email==""||details.userName==""||details.password==""||details.confirmPassword==""){
                throw("all fields are mendetory")
            }

            if(details.password!=""&&details.confirmPassword!=""&&details.password!=details.confirmPassword){
                throw("passwords does not metch")
            }
            setResponse({
                status:"success",
                message:"success"
            })
            localStorage.setItem("user",JSON.stringify({
                userName:details.userName,
                email:details.email
            }))
            navigate("/")
        }catch(err){
            console.log(err)
            setResponse({
                message:`${err?.message||err}`,
                status:"failed"
            })
        }
    }

    return(
        <div className="w-[100%] h-[100%] flex ">
             <div className="w-[60%] h-[100%] flex items-center justify-center">
                 <img className="w-[70%]" src={image} alt="" />
             </div>
             <div className="w-[40%] p-20">

                <p className="text-2xl text-center text-blue-500 font-semibold ">Create Account</p>

                <div className="rounded-lg w-[100%] flex flex-col py-10 gap-5 items-center">
                    <input onChange={(e)=>{setDetails((prev)=>{return{...prev,email:e.target.value}})}} value={details.email} type="text" placeholder="Enter Email" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input onChange={(e)=>{setDetails((prev)=>{return{...prev,userName:e.target.value}})}} value={details.userName} type="text" placeholder="Enter Username" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input onChange={(e)=>{setDetails((prev)=>{return{...prev,password:e.target.value}})}} value={details.password} type="password" placeholder="Enter password" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input onChange={(e)=>{setDetails((prev)=>{return{...prev,confirmPassword:e.target.value}})}} value={details.confirmPassword} type="password" placeholder="Confirm Password" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <button onClick={HandleSubmit} className="p-2 text-white bg-blue-500 rounded-lg text-lg font-semibold cursor-pointer" >REGISTER</button>
                    {response.status=="failed"&&(
                        <p className="text-center text-red-500">{response.message}</p>
                    )}
                </div>

                <p className="text-sm text-center">already have a account <NavLink to="/login" className="text-blue-500 underline">log in</NavLink></p>
                
             </div>
        </div>
    )
}

export default Register;