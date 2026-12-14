import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import Maths from './pages/Maths'
import MathOperations from './pages/MathOperations'

function App() {

  return (
    <div className='w-[100%] h-[100vh]'>
      <div className='w-[100%] h-[7.5%]'>
          <NavBar/>
      </div>
      <div className='w-[100%] h-[92.5%] flex' >
        <div className='w-[22%] h-[100%] border-r border-zinc-200'>
          <SideBar/>
        </div>
        <div className='w-[78%] h-[100%]'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/maths' element={<Maths/>}/>
            <Route path='/maths/maths-operations' element={<MathOperations/>}/>
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
