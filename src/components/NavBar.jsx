import logo from "../assets/images/logo.jpg"
const NavBar = ()=>{
    return(
        <div className="w-[100%] h-[100%] px-2 flex justify-between items-center shadow">
            <div className=" flex gap-2 justify-center items-center h-[100%]">
                <img src={logo} className="h-[100%]" alt="" />
                <p className="font-semibold text-blue-400 text-lg">Learn Stack</p>
            </div>
        </div>
    )
}

export default NavBar;