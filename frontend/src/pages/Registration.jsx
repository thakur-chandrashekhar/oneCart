import React from 'react'
import Logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom'
import google from '../assets/google.png'
import { IoEyeOutline } from "react-icons/io5";
import { IoEye } from "react-icons/io5";
import { useState } from 'react';
import { useContext } from 'react';
import { authDataContext } from '../context/AuthContext';
import axios from 'axios'
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';
import { userDataContext } from '../context/UserContext';
import { toast } from 'react-toastify';
import Loading from '../component/Loading';

function Registration() {
    let [show,setShow] = useState(false)
    let {serverUrl} = useContext(authDataContext)
    let [name,setName] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let { getCurrentUser } = useContext(userDataContext)
    let [loading,setLoading] = useState(false)

    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState("")
    const [timer, setTimer] = useState(0)

    let navigate = useNavigate()

    React.useEffect(() => {
      let interval = null;
      if (timer > 0) {
        interval = setInterval(() => {
          setTimer((prev) => prev - 1);
        }, 1000);
      }
      return () => clearInterval(interval);
    }, [timer]);

    const handleSignup = async (e) => {
        setLoading(true)
        e.preventDefault()
        try {
         const result = await axios.post(serverUrl + '/api/auth/registration',{
            name,email,password
         },{withCredentials:true})
         setLoading(false)
         if (result.data?.otpSent) {
             setOtpSent(true)
             setTimer(30)
             toast.success("Verification OTP sent to your email")
         }
        } catch (error) {
            setLoading(false)
            console.log(error)
            toast.error(error.response?.data?.message || "User Registration Failed")
        }
    }

    const handleVerifyOtp = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await axios.post(serverUrl + '/api/auth/verify-otp',{
                email, otp
            },{withCredentials:true})
            if (response.data && response.data.token) {
                localStorage.setItem("token", response.data.token);
            }
            setLoading(false)
            await getCurrentUser()
            navigate("/")
            toast.success("User Registration Successful")
        } catch (error) {
            setLoading(false)
            console.log(error)
            toast.error(error.response?.data?.message || "OTP Verification Failed")
        }
    }

    const handleResendOtp = async () => {
        try {
            setTimer(30)
            await axios.post(serverUrl + '/api/auth/resend-otp', { email })
            toast.success("OTP Resent successfully")
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || "Resend OTP Failed")
        }
    }

    const googleSignup = async () => {
        if (!auth || !provider) {
            toast.error("Google Login is not configured (missing VITE_FIREBASE_APIKEY in .env)");
            return;
        }
        try {
            const response = await signInWithPopup(auth , provider)
            let user = response.user
            let name = user.displayName;
            let email = user.email

            const result = await axios.post(serverUrl + "/api/auth/googlelogin" ,{name , email} , {withCredentials:true})
            console.log(result.data)
            if (result.data && result.data.token) {
                localStorage.setItem("token", result.data.token);
            }
            await getCurrentUser()
            navigate("/")
            toast.success("User Registration Successful")

        } catch (error) {
            console.log(error)
            if (error.code === "auth/popup-blocked" || error.message?.includes("popup")) {
                toast.error("Popup blocked! Please allow popups for this site in your browser settings.");
            } else {
                toast.error(error.response?.data?.message || error.message || "User Registration Failed")
            }
        }
        
    }
  
  return (
    <div className='w-[100vw] h-[100vh] bg-[#f7f8fa] text-gray-800 flex flex-col items-center justify-start pt-6'>
    <div className='w-[100%] h-[60px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer' onClick={()=>navigate("/")}>
    <img className='w-[32px] h-[32px]' src={Logo} alt="Logo" />
    <h1 className='text-[22px] font-sans font-extrabold text-[#1c2a30]'>OneCart</h1>
    </div>

    <div className='w-[100%] h-[80px] flex items-center justify-center flex-col gap-[5px] mt-4'>
        <span className='text-[24px] font-extrabold text-gray-900'>Create Account</span>
        <span className='text-[14px] text-gray-500 font-medium'>{otpSent ? "Verify the code sent to your email to activate account" : "Welcome to OneCart, Place your order"}</span>
    </div>
    <div className='max-w-[480px] w-[90%] bg-white border border-gray-200 shadow-md rounded-2xl flex items-center justify-center py-8 mt-2'>
        {!otpSent ? (
            <form action="" onSubmit={handleSignup} className='w-[90%] flex flex-col items-center justify-start gap-[20px]'>
                <button type="button" className='w-[100%] h-[50px] bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl flex items-center justify-center gap-[10px] py-[10px] cursor-pointer font-bold transition shadow-sm' onClick={googleSignup} >
                    <img src={google} alt="" className='w-[18px]'/> Register with Google
                </button>
                <div className='w-[100%] flex items-center justify-center gap-[10px] text-[13px] text-gray-400 font-bold'>
                 <div className='w-[40%] h-[1px] bg-gray-200'></div> OR <div className='w-[40%] h-[1px] bg-gray-200'></div>
                </div>
                <div className='w-[100%] flex flex-col items-center justify-center gap-[15px] relative'>
                    <input type="text" className='w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm' placeholder='UserName' required onChange={(e)=>setName(e.target.value)} value={name}/>
                     <input type="email" className='w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm' placeholder='Email' required onChange={(e)=>setEmail(e.target.value)} value={email}/>
                     <div className="w-[100%] relative">
                       <input type={show?"text":"password"} className='w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm' placeholder='Password' required onChange={(e)=>setPassword(e.target.value)} value={password}/>
                       {!show && <IoEyeOutline className='w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]' onClick={()=>setShow(prev => !prev)}/>}
                       {show && <IoEye className='w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]' onClick={()=>setShow(prev => !prev)}/>}
                     </div>
                      <button className='w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[10px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all'>{loading? <Loading/> :"Create Account"}</button>
                      <p className='flex gap-[8px] text-[14px] text-gray-600 mt-2'>You have an account? <span className='text-[#0f62fe] font-bold cursor-pointer hover:underline' onClick={()=>navigate("/login")}>Login</span></p>
                </div>
            </form>
        ) : (
            <form action="" onSubmit={handleVerifyOtp} className='w-[90%] flex flex-col items-center justify-center gap-[20px]'>
                <div className='w-[100%] flex flex-col items-center justify-center gap-[20px] relative'>
                     <h2 className='text-[18px] font-bold text-gray-800'>Verify Email OTP</h2>
                     <p className='text-[13px] text-gray-500 text-center leading-relaxed'>We've sent a 6-digit activation code to <br /><b className="text-gray-700">{email}</b></p>
                     <input type="text" maxLength={6} className='w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-center tracking-[10px] text-[20px] font-bold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm' placeholder='000000' required onChange={(e)=>setOtp(e.target.value)} value={otp}/>
                     <button className='w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[5px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all'>{loading? <Loading/> : "Verify & Register"}</button>
                     
                     <div className='flex items-center justify-between w-[100%] mt-2 px-[5px]'>
                         <button type="button" onClick={()=>setOtpSent(false)} className='text-[13px] text-gray-400 hover:text-gray-650 cursor-pointer font-semibold'>&larr; Back to register</button>
                         {timer > 0 ? (
                             <span className='text-[13px] text-gray-400 font-semibold'>Resend in {timer}s</span>
                         ) : (
                             <button type="button" onClick={handleResendOtp} className='text-[13px] text-[#0f62fe] hover:text-[#004ee6] font-bold cursor-pointer'>Resend OTP</button>
                         )}
                     </div>
                </div>
            </form>
        )}
    </div>
    </div>
  )
}

export default Registration
