import React from 'react'
import { Navigate } from 'react-router-dom'

function Protectedrouter({children}) {
  const user_data = JSON.parse(localStorage.getItem("user_details"))
  if(user_data===null){
    return <Navigate to='/login'/>
  }else{
    return children
  }
}

export default Protectedrouter