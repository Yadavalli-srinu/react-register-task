import React from 'react'
import Register from './components/Register'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Profile from './components/Profile'
import Protectedrouter from './components/Protectedrouter'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login'  element={ <Login />}/>
      <Route path='/register'  element={<Register/>}/>
      <Route path='/profile' element={ <Protectedrouter> <Profile/> </Protectedrouter>}></Route>
    </Routes>
  )
}

export default App