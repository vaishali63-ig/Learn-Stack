import { NavLink } from "react-router"
import logo from "../assets/images/logo.jpg"
import profile from "../assets/images/profile.avif"
const NavBar = ()=>{
    return(
        <div className="w-[100%] h-[100%] px-2 flex justify-between items-center shadow">
            <NavLink to="/" className=" flex gap-2 justify-center items-center h-[100%]">
                <img src={logo} className="h-[100%]" alt="" />
                <p className="font-semibold text-blue-400 text-lg">Learn Stack</p>
            </NavLink>
            <div className="h-[90%]">
                <img className=" h-[100%] cursor-pointer" src={profile} alt="" />
            </div>
        </div>
    )
}

export default NavBar;