import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
    let navigate = useNavigate()
  return (
    <div className='w-[100vw] h-[100vh] bg-[#f7f8fa] md:text-[50px] text-[26px] font-extrabold flex items-center justify-center text-gray-800 flex-col gap-[20px]'>
      404 Page Not Found
      <button className='bg-[#0f62fe] hover:bg-[#004ee6] px-[25px] py-[12px] rounded-xl text-[15px] font-bold text-white shadow-md shadow-blue-500/10 cursor-pointer transition-colors duration-200' onClick={()=>navigate("/login")}>Login</button>
    </div>
  )
}

export default NotFound
