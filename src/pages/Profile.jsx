import { useEffect } from "react";
import { useNavigate } from "react-router";

const Profile = ()=>{
    const navigate = useNavigate();
    useEffect(()=>{
      const isUser = !!localStorage.getItem("user")
      if(!isUser){
         navigate("/login")
      }
    },[])
    return(
        <div>profile will be implimented soon in new updates</div>
    )
}

export default Profile;