import { useState } from "react";

const MathOperations = ()=>{
    const [mode,setMode] = useState("init")
    const mathOperations = ["addition","subtraction","multiplication","division"]
    const [settings,setSettings] = useState({
        level:"easy",
        operations:["addition","subtraction"],
        timmer:10
    })
    const handleOperationChabge = (operation)=>{
        const exists = settings.operations.includes(operation)
        if(exists){
            setSettings((prev)=>{return{
                ...prev,
                operations:prev.operations.filter((o)=>o!=operation)
            }})
        }else{
            setSettings((prev)=>{return{
                ...prev,
                operations:[...prev.operations,operation]
            }})
        }
    }
    switch (mode) {
        case "init":
            return(
            <div className="w-[100%] h-[100] p-7">
                 <p className="text-xl  font-semibold text-blue-400 text-center">Settings</p>
                 <div className="flex justify-between mt-4 gap-5 flex-wrap px-10 ">
                 <select className="w-[45%] p-2 border border-zinc-200 rounded-lg" value={settings.level} onChange={(e)=>{setSettings((prev)=>{return{...prev,level:e.target.value}})}} name="level" id="level">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                 </select>
                <input className="w-[45%] p-2 border border-zinc-200 rounded-lg" value={settings.timmer} onChange={(e)=>{setSettings((prev)=>{return{...prev,timmer:e.target.value}})}} type="number" name="timmer" id="" placeholder="Enter Timmer in seconds" />
                 <div className="w-[40%] flex gap-4 flex-wrap justify-start">
                    {
                        mathOperations.map((o)=>{
                            return(
                                <label className="cursor-pointer w-[40%] flex gap-1 justify-center items-center" htmlFor={o}>
                                    <input className="cursor-pointer" id={o} type="checkbox" onChange={()=>handleOperationChabge(o)} checked={settings.operations.includes(o)} />
                                    {o}
                                </label>
                            )
                        })
                    }
                 </div>
                 </div>
                 <div className="w-[100%] flex justify-center mt-4">
                    <button className="text-white border border-zinc-200 bg-blue-400 rounded-lg shadow-lg cursor-pointer p-2 px-4 font-semibold text-lg">Start</button>
                 </div>
            </div>
            )
    }
}

export default MathOperations;