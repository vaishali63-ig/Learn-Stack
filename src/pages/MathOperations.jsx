import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";

const MathOperations = ()=>{
    const [mode,setMode] = useState("init")
    const mathOperations = ["addition","subtraction","multiplication","division"]
    const [timmer,setTimmer] = useState(1)
    const [problemCount,setProblemCount] = useState(0);
    const [ansInput,setAnsInput] = useState("")
    const [result,setResult] = useState({
        problems:[],
        score:0,
        timeTaken:0
    })
    const levelData = {
        easy:{
            operation: 1,
            maxNumber: 10,
        },
        medium:{
            operation:1,
            maxNumber:100,
        },
        hard:{
            operation:1,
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

       if(operations[0]=="division"){
         if(numbers[0]<numbers[1]){
            const tmp = numbers[0];
            numbers[0]=numbers[1];
            numbers[1] = tmp
         }
         if(numbers[1]==0){
            numbers[i]=1;
         }
       }

       const stack = []

       for(let i=0;i<numbers.length;i++){
          stack.push(numbers[i]);
          if (i<operations.length){
            stack.push(operations[i])
          }
       }
 console.log(stack)
       setProblem({
        numbers:numbers,
        operations: operations,
        stack:stack
       })
       setProblemCount((prev)=>prev+1)

    }

    const [settings,setSettings] = useState({
        level:"easy",
        operations:["addition","subtraction"],
        timmer:100,
        totalProblems:10
    })


    const solve = (prob)=>{
      while(prob.length>1){
        if(prob.includes("multiplication")){
            const idx = prob.indexOf("multiplication");
            const ans = prob[idx-1]*prob[idx+1];
            prob[idx+1] = ans;
            prob.splice(idx-1,2)
        }else if(prob.includes("division")){
            const idx = prob.indexOf("division");
            const ans =Math.trunc(prob[idx-1]/prob[idx+1]);
            prob[idx+1] = ans;
            prob.splice(idx-1,2);
        }else if(prob.includes("addition")){
            const idx = prob.indexOf("addition");
            const ans =prob[idx-1]+prob[idx+1];
            prob[idx+1] = ans;
            prob.splice(idx-1,2);
        }else{
            const idx = prob.indexOf("subtraction");
            const ans =prob[idx-1]-prob[idx+1];
            prob[idx+1] = ans;
            prob.splice(idx-1,2);
        }
      }

      return prob[0]

    }


    const handleScore = ()=>{
      const ans = solve(problem.stack.map((el)=>el));
      if (ans==ansInput){
        setResult((prev)=>{return{
            ...prev,
            score: prev.score+1,
            problems:[...prev.problems,{...problem,ans:ans,input:ansInput}]
        }})
      }else{
        setResult((prev)=>{return{
            ...prev,
            problems:[...prev.problems,{...problem,ans:ans,input:ansInput}]
        }})
      }
    }
    const inputRef = useRef(null);
    const handelNext = ()=>{
        if(ansInput==""){
            alert("please enter answer");
            return;
        }
        handleScore();
        setAnsInput("")
        if(problemCount==settings.totalProblems){
            setMode("finish")
            setResult((prev)=>{return{
                ...prev,
                timeTaken:settings.timmer-timmer
            }})
            return
        }
        generateProblem();
        inputRef.current?.focus()
    }

    const handleStart =()=>{
       if(levelData?.[settings.level].operation>settings.operations.length){
        alert(`please select atliest ${levelData?.[settings.level].operation} operations for this level`)
        return;
       }
       setMode("solve")
       setResult({
        problems:[],
        score:0,
        timeTaken:0
       })
       setProblemCount(0)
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
    let id = useRef();
    useEffect(()=>{
      if(id.current){
        clearInterval(id.current)
      }
      if(mode=="solve"){
        setTimmer(settings.timmer)
        id.current = setInterval(()=>{setTimmer((prev)=>prev-1)},1000)
      }
    },[mode])
    useEffect(()=>{
      if(mode=="solve" && timmer==0){
        setMode("finish")
         setResult((prev)=>{return{
                ...prev,
                timeTaken:settings.timmer-timmer
        }})
      }
    },[timmer]);
    const navigate = useNavigate();
    useEffect(()=>{
      const isUser = !!localStorage.getItem("user")
      if(!isUser){
         navigate("/login")
      }
    },[])
    switch (mode) {
        case "init":
            return(
            <div className="w-[100%] h-[100] p-7">
                <div className="w-[100%]">
                    <NavLink to="/maths" className="text-blue-400">Go Mathematics page</NavLink>
                </div>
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
                <div className="w-[100%] h-[100%]">
                <div className="h-[10%]">
                 <button onClick={()=>setMode("init")} className="text-blue-400 underline p-5 cursor-pointer">Go To Settings</button>
                </div>
                <div className="w-[100%] h-[90%] flex flex-col gap-8 justify-center items-center">
                    <div className="flex gap-10 w-[50%] justify-center text-blue-400 font-semibold mb-5">
                    <p>Problem {problemCount} of {settings.totalProblems}</p>
                    <p>Finishing in {timmer} seconds</p>
                    </div>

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

                    <div className="flex flex-col items-center gap-5">
                        <input ref={inputRef} value={ansInput} onChange={(e)=>{setAnsInput(e.target.value)}} className=" rounded-lg p-2 border-2 border-blue-400 text-2xl text-blue-400 text-center font-semibold" type="number" placeholder="Type Your Answer" onKeyDown={(e)=>{if(e.key=="Enter")handelNext()}} />
                        <button onClick={handelNext} className="p-2 rounded-lg text-lg font-semibold text-white cursor-pointer bg-blue-400">Submit</button>
                    </div>

                </div>
                </div>
            )
        case "finish":
            return(
                <div className="p-10 flex flex-col items-center gap-5 h-[100%]">
                    <p className="text-3xl text-center text-blue-400 font-semibold">SCORE: {result.score}/{settings.totalProblems}</p>
                    <p>Finished In: {result.timeTaken} Seconds</p>
                    <div className="w-[60%] px-5 flex justify-around">
                        <NavLink to="/" className="text-lg p-2 text-blue-400 border border-blue-400 rounded-lg shadow-lg font-semibold cursor-pointer">Go To Home</NavLink>
                        <button onClick={handleStart} className="bg-blue-400 text-white text-lg font-semibold p-2 rounded-lg shadow-lg cursor-pointer">Solve Again</button>
                    </div>
                    <div className="h-[70%] p-5 w-[60%] flex flex-col gap-2 overflow-y-auto">
                        {
                            result.problems.map((p)=>{
                                return(
                                    <div className={`flex gap-4 p-2 border-2 text-lg font-semibold rounded-lg items-center ${p.ans==p.input?"border-green-400":"border-red-400"}`}>
                                        {p.stack.map((el,idx)=>{
                                            return(
                                                <p className="w-[1rem]">{idx%2==0?el:symbolMap?.[el]}</p>
                                            )
                                        })}
                                        <p className="w-[1rem]">=</p>
                                        <p className="w-[1rem]">{p.ans}</p>
                                        <p></p>
                                        <p className="">{"Your Ans: "}{p.input}</p>
                                    </div>
                                )
                            })
                        }
                    </div>

                </div>
            )
    }
}

export default MathOperations;