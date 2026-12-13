import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'

function App() {

  return (
    <div className='w-[100%] h-[100vh]'>
      <div className='w-[100%] h-[7.5%] border-b border-zinc-200'>
          <NavBar/>
      </div>
      <div className='w-[100%] h-[92.5%] flex' >
        <div className='w-[22%] h-[100%] border-r border-zinc-200'>
          <SideBar/>
        </div>
        <div className='w-[78%] h-[100%]'>
          <Routes>
            <Route path='/' element={<Home/>}/>
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
