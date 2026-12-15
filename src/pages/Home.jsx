import { NavLink } from "react-router"
import logo from "../assets/images/logo.jpg"

const Home = ()=>{
    return(
        <div className="w-[100%] h-[100%] flex flex-col gap-4 pt-20 items-center">
            <img src={logo} className="h-[7rem] w-[7rem] rounded-[100%] border-2 shadow-lg shadow-blue-400 border-blue-400 transaction-transform ease-in-out duration-300 hover:scale-102" alt="" />
            <p className="text-3xl text-center font-semibold">
                Welecome To <span className="text-blue-400">Learn Stack</span>
            </p>
            <p className="text-venter w-[50%] text-center">Learn stack is a ed. tech. platform designed to practice, improve and learn. Currently it only has math operations practice module under mathematics section new modules and sections will be added in the future updates</p>
            <NavLink to="/maths" className="p-2 bg-blue-400 rounded-lg text-lg text-white font-semibold">Start Now</NavLink>
        </div>
    )
}

export default Home 