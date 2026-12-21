import './App.css'
import { Route, Routes, useLocation } from 'react-router'
import Home from './pages/Home'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import Maths from './pages/Maths'
import MathOperations from './pages/MathOperations'
import Register from './pages/register'
import { useEffect, useState } from 'react'
import Login from './pages/Login'
import Profile from './pages/Profile'

function App() {

  const currPath = useLocation().pathname
  const [user,setUser] = useState(null)

  useEffect(()=>{
     try{
      const localUser = JSON.parse(localStorage.getItem("user"));
      setUser(localUser)
     }catch(err){
      console.log(err)
     }
  },[])

  return (
    <div className='w-[100%] h-[100vh]'>
      <div className='w-[100%] h-[7.5%]'>
          <NavBar user={user} />
      </div>
      <div className='w-[100%] h-[92.5%] flex' >
        <div className={`h-[100%] border-r border-zinc-200 ${currPath=="/register"||currPath=="/login"?"hidden w-[0%]":"w-[22%]"}`}>
          <SideBar/>
        </div>
        <div className={` ${currPath=="/register"||currPath=="/login"?"w-[100%]":"w-[78%]"} h-[100%] `}>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/maths' element={<Maths/>}/>
            <Route path='/register' element={<Register/>} />
            <Route path='/maths/maths-operations' element={<MathOperations/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/profile' element={<Profile/>}/>
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
