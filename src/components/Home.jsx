// import React from 'react'
// import { Link } from 'react-router-dom'
// function Home() {
//   return (
//     <div>
//         <h1>Welcom To POPX</h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
//         <button><Link to="/register"> Create New Account</Link></button>
//         <button><Link to='/login'>Already Registered?Login</Link></button>
        
//     </div>
//   )
// }

// export default Home
   

import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="container">
      <div className="content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <Link to="/register">
          <button className="primary-btn">Create Account</button>
        </Link>

        <Link to="/login">
          <button className="secondary-btn">Already Registered? Login</button>
        </Link>
      </div>
    </div>
  )
}

export default Home