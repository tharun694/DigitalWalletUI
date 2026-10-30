import './App.css'
import { Route, Routes } from 'react-router-dom'
import User from './User'
import Trans from './Trans'
import Dashboard from './Dasboard'
function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Dashboard />}/>
      <Route path='/user' element={<User />} />
      <Route path='/trans' element={<Trans />} />
    </Routes>
    </>
  )
}

export default App
