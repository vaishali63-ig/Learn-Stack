import { useState } from "react";

const MathOperations = ()=>{
    const [mode,setMode] = useState("init")
    const mathOperations = ["addition","subtraction","multiplication","division"]
    const [timmer,setTimmer] = useState(1)
    const levelData = {
        easy:{
            operation: 1,
            maxNumber: 10,
        },
        medium:{
            operation:2,
            maxNumber:100,
        },
        hard:{
            operation:3,
            maxNumber:1000
        }
    }

    const symbolMap = {
        "addition":"+",
        "subtraction":"-",
        "multiplication":"x",
        "division":"÷"
    }

    const [problem,setProblem] = useState({
        numbers:[],
        operations:[],
        stack:[]
    })

    const generateProblem = ()=>{
       const currLevelData = levelData?.[settings.level]

       const numbers = []
       for(let i=0;i<=currLevelData.operation;i++){
         const currRandomNumber = Math.floor(Math.random()*(currLevelData.maxNumber+1))
         numbers.push(currRandomNumber);
       }

       const operations = []

       for(let i=0;i<currLevelData.operation;i++){
         const currRandomOperation = settings.operations[Math.floor(Math.random()*settings.operations.length)]
         operations.push(currRandomOperation);
       }

       const stack = []

       for(let i=0;i<numbers.length;i++){
          stack.push(numbers[i]);
          console.log(stack)
          if (i<operations.length){
            stack.push(operations[i])
          }
       }

       setProblem({
        numbers:numbers,
        operations: operations,
        stack:stack
       })

    }

    const [settings,setSettings] = useState({
        level:"easy",
        operations:["addition","subtraction"],
        timmer:100,
        totalProblems:10
    })

    const handleStart =()=>{
       if(levelData?.[settings.level].operation>settings.operations.length){
        alert(`please select atliest ${levelData?.[settings.level].operation} operations for this level`)
        return;
       }
       setTimmer(settings.timmer)
       setMode("solve")
       generateProblem();
    }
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
                <div className="w-[45%]">
                <label htmlFor="level">Level</label>
                 <select className="w-[100%] p-2 border border-zinc-200 rounded-lg" value={settings.level} onChange={(e)=>{setSettings((prev)=>{return{...prev,level:e.target.value}})}} name="level" id="level">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                 </select>
                 </div>
                <div className="w-[45%]">
                <label htmlFor="timmer">Time</label>
                <input className="w-[100%] p-2 border border-zinc-200 rounded-lg" value={settings.timmer} onChange={(e)=>{setSettings((prev)=>{return{...prev,timmer:e.target.value}})}} type="number" name="timmer" id="timmer" placeholder="Enter Timmer in seconds" />
                </div>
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
                    <button onClick={handleStart} className="text-white border border-zinc-200 bg-blue-400 rounded-lg shadow-lg cursor-pointer p-2 px-4 font-semibold text-lg">Start</button>
                 </div>
            </div>
            )
        case "solve":
            return(
                <div className="w-[100%] h-[100%] flex flex-col gap-8 justify-center items-center">

                    <div className="flex gap-4">
                        {
                            problem.stack.map((el,idx)=>{
                                return(
                                    <div className={`p-2 px-4 rounded text-2xl font-semibold ${idx%2==0?"text-white bg-blue-400":""}`}>
                                        { idx%2==0?el:symbolMap?.[el]}
                                    </div>
                                )
                            })
                        }
                    </div>

                    <div>
                        <input className=" rounded-lg p-2 border-2 border-blue-400 text-2xl text-blue-400 text-center font-semibold" type="number" placeholder="Type Your Answer" />
                    </div>

                </div>
            )
    }
}

export default MathOperations;