import React from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { useState } from 'react'
import { useContext } from 'react'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { useEffect } from 'react'
import { SiEbox } from "react-icons/si";

function Orders() {
  let [orders,setOrders] = useState([])
  let {serverUrl} = useContext(authDataContext)

  const fetchAllOrders =async () => {
    try {
      const result = await axios.post(serverUrl + '/api/order/list' , {} ,{withCredentials:true})
      setOrders(result.data.reverse())
    } catch (error) {
      console.log(error)
    }
  }

  const statusHandler = async (e , orderId) => {
    try {
      const result = await axios.post(serverUrl + '/api/order/status' , {orderId,status:e.target.value},{withCredentials:true})
      if(result.data){
        await fetchAllOrders()
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    fetchAllOrders()
  },[])

  return (
    <div className='w-[99vw] min-h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 transition-colors duration-300 pb-12'>
      <Nav/>
      <div className='w-[100%] h-[100%] flex items-center lg:justify-start justify-center'>
        <Sidebar/>
        <div className='lg:w-[85%] md:w-[70%] h-[100%] lg:ml-[310px] md:ml-[250px] mt-[75px] flex flex-col gap-[20px] overflow-x-hidden py-[40px] ml-[100px] max-w-[1000px]'>
          <div className='text-[26px] md:text-[30px] font-extrabold text-gray-900 dark:text-white tracking-wide mb-4 px-[10px]'>All Orders List</div>
          {
            orders.map((order,index)=>(
              <div key={index} className='w-[90%] bg-white dark:bg-[#151719] border border-gray-200 dark:border-gray-800/85 shadow-sm rounded-2xl flex lg:items-center items-start justify-between flex-col lg:flex-row p-[18px] md:px-[25px] gap-[20px] hover:shadow-md transition-all'>
                <div className='flex items-center gap-4'>
                  <SiEbox className='w-[50px] h-[50px] text-[#0f62fe] dark:text-[#4589ff] p-2.5 rounded-xl bg-[#0f62fe]/10 dark:bg-[#0f62fe]/15 border border-[#0f62fe]/20 dark:border-[#4589ff]/20 hidden sm:block'/>
                  <div>
                    <div className='flex items-start justify-center flex-col gap-[2px] text-[14px] md:text-[15px] text-gray-800 dark:text-gray-100 font-bold'>
                      {
                        order.items.map((item,idx)=>{
                          if(idx === order.items.length - 1){
                             return <p key={idx}>{item.name.toUpperCase()} &times; {item.quantity} <span className='text-gray-500 dark:text-gray-400 font-normal'>({item.size})</span></p>
                          }else{
                             return <p key={idx}>{item.name.toUpperCase()} &times; {item.quantity} <span className='text-gray-500 dark:text-gray-400 font-normal'>({item.size})</span>,</p>
                          }
                        })
                      }
                    </div>
                    <div className='text-[13px] text-gray-500 dark:text-gray-400 mt-2 leading-relaxed font-semibold'>
                      <p className='font-bold text-gray-700 dark:text-gray-300'>{order.address.firstName + " " + order.address.lastName}</p>
                      <p>{order.address.street}</p>
                      <p>{order.address.city}, {order.address.state}, {order.address.country} - {order.address.pinCode}</p>
                      <p className='text-gray-400 dark:text-gray-500 mt-1'>{order.address.phone}</p>
                    </div>
                  </div>
                </div>
                <div className='text-[13px] text-gray-500 dark:text-gray-400 leading-relaxed font-semibold min-w-[150px]'>
                  <p>Items Count: <span className='text-gray-800 dark:text-gray-200 font-bold'>{order.items.length}</span></p>
                  <p>Method: <span className='text-gray-800 dark:text-gray-200 font-bold'>{order.paymentMethod.toUpperCase()}</span></p>
                  <p>Payment: <span className={`font-bold ${order.payment ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>{order.payment ? 'Done' : 'Pending'}</span></p>
                  <p>Date: <span className='text-gray-700 dark:text-gray-300'>{new Date(order.date).toLocaleDateString()}</span></p>
                  <p className='text-[18px] text-gray-950 dark:text-white font-extrabold mt-1'> ₹ {order.amount}</p>
                </div>
                <select value={order.status} className='px-3 py-2 bg-white dark:bg-[#151719] text-gray-700 dark:text-gray-300 font-bold rounded-xl border border-gray-300 dark:border-gray-800 focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none hover:border-gray-400 dark:hover:border-gray-700 text-[13px] md:text-[14px] shadow-sm transition-colors cursor-pointer' onChange={(e)=>statusHandler(e,order._id)} >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Orders;
