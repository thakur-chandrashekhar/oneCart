import React, { useContext, useState } from 'react'
import logo from '../assets/logo.png'
import { IoEyeOutline } from "react-icons/io5";
import { IoEye } from "react-icons/io5";
import axios from 'axios'
import { authDataContext } from '../context/AuthContext';
import { adminDataContext } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Login() {
  let [show,setShow] = useState(false)
  let [email,setEmail] = useState("")
  let [password,setPassword] = useState("")
  let {serverUrl} = useContext(authDataContext)
  let { getAdmin } = useContext(adminDataContext)
  let navigate = useNavigate()
  const [loading,setLoading] = useState(false)

  const AdminLogin = async (e) => {
    setLoading(true)
    e.preventDefault()
    try {
      const result = await axios.post(serverUrl + '/api/auth/adminlogin',{email , password} , {withCredentials:true})
      console.log(result.data)
      if (result.data) {
        localStorage.setItem("token", result.data);
      }
      toast.success("AdminLogin Successfully")
      getAdmin()
      navigate("/")
      setLoading(false)
    } catch (error) {
      console.log(error)
      toast.error("AdminLogin Failed")
      setLoading(false)
    }
  }

  return (
    <div className="w-[100vw] h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 flex flex-col items-center justify-start pt-6 transition-colors duration-300">
      <div className="w-[100%] h-[60px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer" >
        <img className="w-[32px] h-[32px]" src={logo} alt="Logo" />
        <h1 className="text-[22px] font-sans font-extrabold text-[#1c2a30] dark:text-white">OneCart</h1>
      </div>
    
      <div className="w-[100%] h-[80px] flex items-center justify-center flex-col gap-[5px] mt-4">
        <span className="text-[24px] font-extrabold text-gray-900 dark:text-white">Admin Login</span>
        <span className="text-[14px] text-gray-500 dark:text-gray-400 font-medium">Welcome to OneCart, Apply to Admin Login</span>
      </div>
      <div className="max-w-[450px] w-[90%] bg-white dark:bg-[#151719] border border-gray-200 dark:border-gray-800/80 shadow-md rounded-2xl flex items-center justify-center py-8 mt-2 transition-all">
        <form onSubmit={AdminLogin} className="w-[90%] flex flex-col items-center justify-start gap-[20px]">
          <div className="w-[100%] flex flex-col items-center justify-center gap-[15px] relative">
            <input 
              type="email" 
              className="w-[100%] h-[50px] border border-gray-300 dark:border-gray-800 bg-white dark:bg-[#151719] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 px-[20px] font-semibold focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm" 
              placeholder="Email" 
              required  
              onChange={(e)=>setEmail(e.target.value)} 
              value={email}
            />
            <div className="w-[100%] relative">
              <input 
                type={show ? "text" : "password"} 
                className="w-[100%] h-[50px] border border-gray-300 dark:border-gray-800 bg-white dark:bg-[#151719] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 px-[20px] font-semibold focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm" 
                placeholder="Password" 
                required 
                onChange={(e)=>setPassword(e.target.value)} 
                value={password}
              />
              {!show && (
                <IoEyeOutline 
                  className="w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]" 
                  onClick={()=>setShow(prev => !prev)}
                />
              )}
              {show && (
                <IoEye 
                  className="w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]" 
                  onClick={()=>setShow(prev => !prev)}
                />
              )}
            </div>
            <button className="w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[10px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
              {loading ? "Signing in..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login;
