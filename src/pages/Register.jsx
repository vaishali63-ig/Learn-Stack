import { NavLink } from "react-router";
import image from "../assets/images/image.jfif"
const Register = ()=>{
    return(
        <div className="w-[100%] h-[100%] flex ">
             <div className="w-[60%] h-[100%] flex items-center justify-center">
                 <img className="w-[70%]" src={image} alt="" />
             </div>
             <div className="w-[40%] p-20">

                <p className="text-2xl text-center text-blue-500 font-semibold ">Create Account</p>

                <div className="rounded-lg w-[100%] flex flex-col py-10 gap-5 items-center">

                    <input type="text" placeholder="Enter Email" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input type="text" placeholder="Enter Username" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input type="password" placeholder="Enter password" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <input type="password" placeholder="Confirm Password" className="w-[80%] p-2 text-lg border rounded-lg" />
                    <button className="p-2 text-white bg-blue-500 rounded-lg text-lg font-semibold" >REGISTER</button>
                    
                </div>

                <p className="text-sm text-center">already have a account <NavLink className="text-blue-500 underlined">log in</NavLink></p>
                
             </div>
        </div>
    )
}

export default Register;