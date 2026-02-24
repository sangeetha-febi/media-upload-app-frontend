import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  const handleRegister = async (e) => {
    e.preventDefault();
    await axios.post( "https://media-upload-app-backend-2.onrender.com/api/auth/register", form);
    navigate("/");
  }

  return (
    <div className=" min-h-screen w-full bg-gray-100 ">

<div>
    <nav className='bg-green-500 border-b border-orange-100 px-6 py-6'>
        <div className='flex  justify-between'>
        <h1 className='text-white font-bold'>  Photos and Videos Uploader App</h1>
        <ul className='flex gap-6'>
            <li className='font-bold text-white '><a href='/'>Login</a></li>
            <li className='font-bold text-white'><a href='/register'>Register</a></li>
           
        </ul>
        </div>
    
    </nav>
    </div>

    <div className='p-6 max-w-sm mx-auto' >
      <h2 className='text-xl font-bold mb-4'>Register Form</h2>
      <form onSubmit={handleRegister} className='space-y-4'>
        <input onChange={handleChange} name='username' className='border p-2 w-full rounded-md' type="text" placeholder='sangee' />
        <input onChange={handleChange} name='email' className='border p-2 w-full rounded-md' type="email" placeholder='sangee@mail.com' />
        <input onChange={handleChange} name='password' className='border p-2 w-full rounded-md' type="password" placeholder='*****' />
        <button type='submit' className='bg-green-500 text-white w-full p-2 rounded-md'>Register</button>
      </form> <div className='mt-4'>
        <h2 className='text-md font-semibold'>Already have an account ? <Link className='text-gray-600 font-bold' to="/">Login</Link></h2>
      </div>
    </div>
  
  
  <footer className="bg-green-500 text-gray-300 py-2 px-6 mt-30">
    <div className="max-w-xl mx-auto mt-12 pt-8  border-gray-800 flex flex-col md:flex-row justify-between items-center gap-5 text-xl">

    <p className='' >&copy; 2025 Photos and Video Uploder App. All rights reserved.</p>
        </div>
    </footer>
    </div>
  )
}

export default Register