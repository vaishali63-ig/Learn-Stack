import { NavLink, useLocation, useNavigate } from "react-router"
import logo from "../assets/images/logo.jpg"
import profile from "../assets/images/profile.avif"
import { useEffect, useState } from "react"
import ProfileCard from "./profileCard"
import { GuestPages } from "../common/StaticData"
const NavBar = ()=>{
    const [showProfileCard,setShowProfileCard] = useState(false)
    const pathname = useLocation().pathname;
    const [user,setUser] = useState(null)
    useEffect(()=>{
      const currUser = JSON.parse(localStorage.getItem("user"))
      setUser(currUser)
    },[pathname])
    return(
        <div className="w-[100%] h-[100%] px-2 flex justify-between items-center shadow relative">
            {showProfileCard&&(<ProfileCard user={user} setShowProfileCard={setShowProfileCard}/>)}
            <NavLink to="/" className=" flex gap-2 justify-center items-center h-[100%]">
                <img src={logo} className="h-[100%]" alt="" />
                <p className="font-semibold text-blue-400 text-lg">Learn Stack</p>
            </NavLink>
            <div className="h-[90%]">
                {user?(
                   <div className="h-[100%] flex gap-1 items-center">
                    <p className="text-blue-500 font-semibold">{user?.userName||""}</p>
                    <img onClick={()=>{setShowProfileCard((prev)=>!prev)}} className=" h-[100%] cursor-pointer" src={profile} alt="" />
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