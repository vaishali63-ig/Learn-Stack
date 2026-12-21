import { useNavigate } from "react-router"
import profile from "../assets/images/profile.avif"

const ProfileCard = ({user,setShowProfileCard})=>{

    const navigate = useNavigate();

    const handleLogOut = ()=>{
        try{

            localStorage.removeItem("user")
            setShowProfileCard(false)
            navigate("/login")

        }catch(err){
            console.log(err)
        }
    }

    return(
        <div className=" flex flex-col items-center justify-center gap-2 absolute h-[10rem] w-[10rem] bg-white rounded-lg border border-zinc-200 shadow-lg top-[110%] right-[1rem] overflow-hidden">
            <img className="w-[40%]" src={profile} alt="" />
            <p className="font-semibold text-blue-500">{user?.userName||"USER"}</p>
            <div className="flex gap-4">
                <button onClick={()=>{navigate("/profile")}} className="bg-blue-500 text-white font-semibold text-sm p-1 rounded shadow cursor-pointer">Profile</button>
                <button onClick={handleLogOut} className="border border-blue-500 text-blue-500 p-1 text-sm rounded shadow cursor-pointer font-semibold">Log Out</button>
            </div>
        </div>
    )
}

export default ProfileCard