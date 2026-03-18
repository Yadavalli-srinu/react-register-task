import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Register.css'
function Register() {

  const [fullname, setFullname] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [company, setCompany] = useState("")
  const [agency, setAgency] = useState("")
  const[image,setImage] = useState("")
  const navigate = useNavigate()
  const handleform = (event) => {
    event.preventDefault()
    const newUser = {fullname,email,phone,password,company,agency,image}
    
    const addNewuser = async () => {
      try {
        let check_user = await fetch(
          `http://localhost:3001/users?email=${newUser.email}`
        );
        let jsonresponse = await check_user.json();

        if (jsonresponse.length == 0) {
          let response = await fetch("http://localhost:3001/users", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(newUser),
          });
          if(response.ok){
            navigate('/login')
          }
          
        } else {
          alert("User Already Exists");
        }
      } catch (error) {
        console.log(error);
      }
    };

    addNewuser();
  };

  return (
    
    <div className="register-container">
      <form className="form-card" onSubmit={handleform}>

        <h2>Create your PopX account</h2>

        <div className="input-group">
          <label>Full Name*</label>
          <input type="text" value={fullname} onChange={(e)=>setFullname(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Phone number*</label>
          <input type="tel" value={phone} onChange={(e)=>setPhone(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Email address*</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Password*</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Company name</label>
          <input type="text" value={company} onChange={(e)=>setCompany(e.target.value)} />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?*</p>

          <label>
            <input
              type="radio"
              value="Yes"
              checked={agency === "Yes"}
              onChange={(e)=>setAgency(e.target.value)}
              required
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              value="No"
              checked={agency === "No"}
              onChange={(e)=>setAgency(e.target.value)}
            />
            No
          </label>
        </div>

        <div className="input-group">
          <label>Profile Image</label>
          <input
            type="file"
            onChange={(e) => {
                const file = e.target.files[0];
              
                const reader = new FileReader();
                reader.onloadend = () => {
                  setImage(reader.result); 
                };
              
                reader.readAsDataURL(file);
            }}
          />
        </div>

        <button type="submit" className="submit-btn">
          Create Account
        </button>

      </form>
    </div>
  )
}

export default Register