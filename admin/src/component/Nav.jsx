import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../assets/logo.png"
import axios from 'axios'
import { authDataContext } from '../context/AuthContext'
import { adminDataContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import { IoSunnyOutline, IoMoonOutline } from 'react-icons/io5'

function Nav() {
    let navigate = useNavigate()
    let {serverUrl} = useContext(authDataContext)
    let {getAdmin} = useContext(adminDataContext)

    const [theme, setTheme] = useState(() => {
        const storedTheme = localStorage.getItem('admin_theme');
        if (storedTheme) return storedTheme;
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return systemPrefersDark ? 'dark' : 'light';
    });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('admin_theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const logOut = async () => {
        try {
            const result = await axios.get(serverUrl + "/api/auth/logout", {withCredentials:true})
            console.log(result.data)
            localStorage.removeItem("token")
            toast.success("LogOut Successfully")
            getAdmin()
            navigate("/login")
        } catch (error) {
            console.log(error)
            toast.error("LogOut Failed")
        }
    }

    return (
        <div className='w-[100vw] h-[75px] bg-[#ffffffba] dark:bg-[#0c0d0eba] backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 z-50 fixed top-0 flex items-center justify-between px-[30px] shadow-sm shadow-gray-200/30 dark:shadow-none'>
            <div className='w-[30%] flex items-center justify-start gap-[10px] cursor-pointer ' onClick={()=>navigate("/")}>
                <img src={logo} alt="" className='w-[32px] h-[32px]'/>
                <h1 className='text-[22px] font-sans font-extrabold text-[#1c2a30] dark:text-white'>OneCart <span className='text-[12px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded ml-1'>Admin</span></h1>
            </div>
            
            <div className='flex items-center gap-4'>
                {/* Theme Toggle Switch */}
                <button 
                    onClick={toggleTheme} 
                    className='w-[40px] h-[40px] rounded-xl flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/40 dark:border-gray-800/40 transition-colors duration-200 cursor-pointer'
                    aria-label="Toggle Theme"
                >
                    {theme === 'light' ? <IoMoonOutline className='w-[20px] h-[20px]' /> : <IoSunnyOutline className='w-[20px] h-[20px]' />}
                </button>
                
                <button className='text-[14px] font-bold bg-[#0f62fe] hover:bg-[#004ee6] py-[8px] px-[20px] rounded-xl text-white shadow-sm transition-colors duration-200 cursor-pointer' onClick={logOut}>LogOut</button>
            </div>
        </div>
    )
}

export default Nav;
