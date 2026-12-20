import { NavLink, useLocation } from "react-router";
import { SideBarOprions } from "../common/StaticData";

const SideBar = ()=>{
    const currPath = useLocation().pathname
    return(
        <div className="w-[100%] h-[100%] p-4 flex flex-col items-center gap-4">
            {
                SideBarOprions.map((o,idx)=>{
                  return(
                    <NavLink key={idx} to={o.path} className={`p-[0.8rem] w-[100%] rounded-lg font-semibold text-lg text-blue-400 ${o.path.split("/")?.[1]==currPath.split("/")?.[1]?"bg-blue-400 text-white":"hover:bg-blue-100"}`}>{o.title}</NavLink>
                  )
                })
            }
        </div>
    )
}

export default SideBar;