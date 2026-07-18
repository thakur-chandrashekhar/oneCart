import React, { useContext, useEffect, useState } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'

function Lists() {
  let [list ,setList] = useState([])
  let {serverUrl} = useContext(authDataContext)

  const fetchList = async () => {
    try {
      let result = await axios.get(serverUrl + "/api/product/list" )
      setList(result.data)
      console.log(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  const removeList = async (id) => {
    try {
      let result = await axios.post(`${serverUrl}/api/product/remove/${id}`,{},{withCredentials:true})
      if(result.data){
        fetchList()
      } else {
        console.log("Failed to remove Product")
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
   fetchList()
  },[])

  return (
    <div className='w-[100vw] min-h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 transition-colors duration-300'>
      <Nav/>
      <div className='w-[100%] h-[100%] flex items-center justify-start'>
        <Sidebar/>

        <div className='w-[82%] h-[100%] lg:ml-[320px] md:ml-[230px] mt-[75px] flex flex-col gap-[20px] overflow-x-hidden py-[40px] ml-[100px] max-w-[900px]'>
          <div className='text-[26px] md:text-[30px] font-extrabold text-gray-900 dark:text-white tracking-wide mb-4 px-[10px]'>All Listed Products</div>

          {
            list?.length > 0 ? (
              list.map((item,index)=>(
                <div className='w-[90%] md:h-[120px] h-[95px] bg-white dark:bg-[#151719] border border-gray-200 dark:border-gray-800/80 shadow-sm hover:shadow-md rounded-2xl flex items-center justify-start gap-[15px] md:gap-[30px] p-[12px] md:px-[30px] transition-all' key={index}>
                  <img src={item.image1} className='w-[75px] h-[75px] md:w-[90px] md:h-[90px] rounded-xl object-cover border border-gray-200/50 dark:border-gray-800/80' alt="" />
                  <div className='flex-1 h-[80%] flex flex-col items-start justify-center gap-[3px]'>
                    <div className='w-[100%] md:text-[18px] text-[14px] font-bold text-gray-800 dark:text-gray-100 truncate'>{item.name}</div>
                    <div className='flex items-center gap-4'>
                      <div className='md:text-[13px] text-[11px] font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded'>{item.category}</div>
                      <div className='md:text-[15px] text-[13px] font-extrabold text-gray-950 dark:text-white'>₹ {item.price}</div>
                    </div>
                  </div>
                  <div className='w-[10%] h-[100%] flex items-center justify-end pr-2 md:pr-0'>
                    <span className='w-[32px] h-[32px] flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white transition-all cursor-pointer font-bold text-[14px]' onClick={()=>removeList(item._id)}>✕</span>
                  </div>
                </div>
              ))
            )
            : (
              <div className='text-gray-500 dark:text-gray-400 text-lg px-[10px]'>No products available.</div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Lists;
