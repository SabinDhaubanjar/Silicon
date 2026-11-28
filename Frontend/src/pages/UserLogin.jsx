import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const UserLogin = () => {

  const navigate = useNavigate()

  const [loggedIn, setloggedIn] = useState(false)
  const [identifier, setidentifier] = useState('')
  const [password, setpassword] = useState('')

  async function loginHandler(e){
    e.preventDefault()

    if(loggedIn === true){
      navigate("/home")
      return
    }

    const form = {
      "username" : identifier,
      "password" : password
    }

    const response = await axios.post("http://localhost:3000/api/auth/login",
      form
    ) 

    if(response.status == 200){
      setloggedIn(true)
      navigate("/home")
    }
  }


  return (
    <div className="min-h-screen w-full bg-black text-white p-4 flex justify-center items-center">

      <form className="w-full max-w-md flex flex-col gap-5 px-6 py-8 bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl">

        {/* Heading */}
        <div className="mb-3">
          <h2 className="text-2xl font-bold text-center">
            Welcome Back!
          </h2>
          <p className="text-sm text-gray-400 text-center mt-2">
            Login to access your account.
          </p>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            onChange={(e)=>{
              setidentifier(e.target.value)
            }}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            onChange={(e)=>{
              setpassword(e.target.value)
            }}
          />
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex justify-between items-center text-sm">

          <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
            <input
              type="checkbox"
              className="accent-blue-600"
            />
            Remember me
          </label>

          <a
            href="/forgot-password"
            className="text-blue-500 hover:text-blue-400 transition"
          >
            Forgot password?
          </a>

        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-3 mt-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 cursor-pointer" onClick={(e)=> {loginHandler(e)}}
        >
          Login
        </button>

        {/* Register Link */}
        <p className="text-sm text-gray-400 text-center">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-blue-500 hover:text-blue-400 font-medium"
          >
            Register
          </a>
        </p>

      </form>
    </div>

  )
}

export default UserLogin