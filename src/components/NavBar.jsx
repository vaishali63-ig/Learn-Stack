import { NavLink } from "react-router"
import logo from "../assets/images/logo.jpg"
import profile from "../assets/images/profile.avif"
const NavBar = ({user})=>{
    return(
        <div className="w-[100%] h-[100%] px-2 flex justify-between items-center shadow">
            <NavLink to="/" className=" flex gap-2 justify-center items-center h-[100%]">
                <img src={logo} className="h-[100%]" alt="" />
                <p className="font-semibold text-blue-400 text-lg">Learn Stack</p>
            </NavLink>
            <div className="h-[90%]">
                {user?(
                   <div>
                    <img className=" h-[100%] cursor-pointer" src={profile} alt="" />
                    <p>{user?.name||""}</p>
                   </div>
                ):(
                    <div className="flex gap-2 h-[100%] items-center font-semibold">
                        <NavLink to={"/login"} className="p-1 text-blue-500 border border-blue-500 rounded-lg shadow ">Login</NavLink>
                        <NavLink to={"/register"} className="border border-blue-500 font-semibold text-white bg-blue-500 rounded-lg p-1 shadow ">Signup</NavLink>
                    </div>
                )}
            </div>
        </div>
    )
}

export default NavBar;