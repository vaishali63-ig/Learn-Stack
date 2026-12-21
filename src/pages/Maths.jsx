import { NavLink, useNavigate } from "react-router";
import { MathsCards } from "../common/StaticData";
import Card from "../components/Card";
import { useEffect } from "react";

const Maths = ()=>{
    const navigate = useNavigate();
    useEffect(()=>{
      const isUser = !!localStorage.getItem("user")
      if(!isUser){
         navigate("/login")
      }
    },[])
    return(
        <div className="h-[100%] w-[100%] p-7 flex flex-wrap justify-between gap-4">
            {
                MathsCards.map((c)=>{
                    return(
                        <NavLink to={c.path}>
                        <Card image={c.image} description={c.description} title={c.title}/>
                        </NavLink>
                    )
                })
            }
        </div>
    )
}

export default Maths;