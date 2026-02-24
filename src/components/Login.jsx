import React, { useState } from 'react'
import axios from "axios";
import { useNavigate, Link } from 'react-router-dom';
import { jwtDecode} from 'jwt-decode';



// http://localhost:8083/api/auth/login

function Login() {
  const[form, setForm] = useState({
    email: "",
    password: ""
  });
  const[error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  // LOGIN API CALL
  const handleLogin = async (e) => {
   e.preventDefault();
   try{
      const response = await axios.post("https://media-upload-app-backend-2.onrender.com/api/auth/login", form);
      console.log("API Success:",response.data);
     localStorage.setItem("token", response.data.token);
     console.log("navigating now");
     navigate("/dashboard");
   }catch(error)
   {
    console.log("API Error:",error.response?.data ||error.message);
   }
     
    }
  return (


    
  <div className=" min-h-screen w-full bg-gray-100 ">


<div>
    <nav className='bg-green-500 border-b border-orange-100 px-6 py-6'>
        <div className='flex  justify-between'>
        <h1 className='text-white font-bold'>  Photos and Videos Upload App</h1>
        <ul className='flex gap-6'>
            <li className='font-bold text-white '><a href='/'>Login</a></li>
            <li className='font-bold text-white'><a href='/register'>Register</a></li>
            <li className='font-bold text-white'><a href='/homepage'>Homepage</a></li>
        </ul>
        </div>
    
    </nav>
    </div>
     
    <div className='p-6 max-w-sm mx-auto '>
      <h2 className='text-xl font-bold mb-4 '>Login Form</h2>

      <form onSubmit={handleLogin} className='space-y-4'>
        <input name='email' onChange={handleChange} className='border p-2 w-full rounded-md' type="email" placeholder='sangee@mail.com' />
        <input name='password' onChange={handleChange} className='border p-2 w-full rounded-md' type="password" placeholder='****' />
        {error && <p>{error}</p>}
        <button type='sumbit' className='bg-green-500 text-white font-bold w-full p-2 rounded-md'>Login</button>
      </form>
      <div className='mt-4'>
        <h2 className='text-md font-semibold'>Don't have an account ? <Link className='text-gray-600 font-bold' to="/register">Register</Link></h2>
      </div>
    </div>
    <footer className="bg-green-500 text-gray-300 py-2 px-6 mt-30">
    <div className="max-w-xl mx-auto mt-12 pt-8  border-gray-800 flex flex-col md:flex-row justify-between items-center gap-5 text-xl">

    <p className='' >&copy; 2026 Photos And Video Upload App. All rights reserved.</p>
        </div>
    </footer>
    </div>
    
      )
}

export default Login