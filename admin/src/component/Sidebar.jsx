import React from 'react'
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaRegListAlt } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { IoGridOutline } from "react-icons/io5";
import { useNavigate, useLocation } from 'react-router-dom';

function Sidebar() {
    let navigate = useNavigate()
    let location = useLocation()

    const isActive = (path) => location.pathname === path;

    const linkClasses = (path) => `
        flex items-center justify-center md:justify-start gap-3 border border-r-0 px-4 py-3 rounded-l-xl cursor-pointer transition-all duration-200 font-bold
        ${isActive(path) 
            ? 'bg-[#0f62fe]/10 text-[#0f62fe] border-[#0f62fe] dark:bg-[#0f62fe]/15 dark:text-[#4589ff] dark:border-[#4589ff]' 
            : 'border-gray-200/40 dark:border-gray-800/40 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/40 hover:text-[#0f62fe] dark:hover:text-[#4589ff]'
        }
    `;

    return (
        <div className='w-[18%] min-h-[100vh] bg-white dark:bg-[#151719] border-r border-gray-200/50 dark:border-gray-800/80 fixed left-0 top-0 pt-[75px] z-45 shadow-sm dark:shadow-none'>
            <div className='flex flex-col gap-4 pt-[40px] pl-[15%] text-[14px]'>
                <div className={linkClasses('/')} onClick={()=>navigate('/')}>
                    <IoGridOutline className='w-[18px] h-[18px]'/>
                    <p className='hidden md:block'>Dashboard</p>
                </div>
                <div className={linkClasses('/add')} onClick={()=>navigate('/add')}>
                    <IoIosAddCircleOutline className='w-[20px] h-[20px]'/>
                    <p className='hidden md:block'>Add Items</p>
                </div>
                <div className={linkClasses('/lists')} onClick={()=>navigate('/lists')}>
                    <FaRegListAlt className='w-[20px] h-[20px]'/>
                    <p className='hidden md:block'>List Items</p>
                </div>
                <div className={linkClasses('/orders')} onClick={()=>navigate('/orders')}>
                    <SiTicktick className='w-[18px] h-[18px]'/>
                    <p className='hidden md:block'>View Orders</p>
                </div>
            </div>
        </div>
    )
}

export default Sidebar;
