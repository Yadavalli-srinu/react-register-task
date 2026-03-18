import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
function Login() {
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")
   
    const navigate = useNavigate()
    const handleform=(event)=>{
      event.preventDefault()

    const fetchData = async()=>{
        try {
            let res = await fetch(`http://localhost:3001/users?email=${email}`)
            let resjson = await res.json()
        if(resjson.length===0){
            alert("Invalid Credentials")
        }else{
            if(resjson[0].password===password){
                localStorage.setItem("user_details",JSON.stringify(resjson[0]))
                navigate('/profile')
            }else{
                alert("Invalid Credentials")
            }
        }
        } catch (error) {
            console.log(error)
        }

    }
    fetchData()
    }
  return (
     <div className="login-container">
      <form className="login-form" onSubmit={handleform}>
        <h1 className="login-title">
          Signin to your <br /> PopX account
        </h1>

        <p className="login-subtitle">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
    // <form onSubmit={handleform}>
    //     <label htmlFor="email">Email address:</label>
    //     <input 
    //     type="email"
    //     placeholder='Enter Email'
    //     id='email'
    //     onChange={(e)=>setEmail(e.target.value)} />

    //     <br /><br />

    //     <label htmlFor="password">password:</label>
    //     <input 
    //     type="password"
    //     placeholder='Enter password'
    //     id='password'
    //     onChange={(e)=>setPassword(e.target.value)} />
        
    //     <br /><br />

    //     <button type='submit'>Login</button>
    // </form>
  )
}

export default Login