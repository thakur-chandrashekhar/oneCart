import React from 'react'
import Title from '../component/Title'
import contact from "../assets/contact.jpg"
import NewLetterBox from '../component/NewLetterBox'

function Contact() {
  return (
    <div className='w-[99vw] min-h-[100vh] flex items-center justify-center flex-col bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-700 dark:text-gray-300 gap-[50px] pt-[100px] pb-[40px] transition-colors duration-300'>
      <Title  text1={'CONTACT'} text2={'US'}/>
      <div className='w-[100%] flex items-center justify-center flex-col lg:flex-row gap-6'>
        <div className='lg:w-[50%] w-[100%] flex items-center justify-center '>
          <img src={contact} alt=""  className='lg:w-[70%] w-[80%] shadow-md shadow-gray-200/50 dark:shadow-none rounded-2xl'/>
        </div>
        <div className='lg:w-[50%] w-[80%] flex items-start justify-center gap-[20px] flex-col mt-[20px] lg:mt-[0px]'>
          <p className='lg:w-[80%] w-[100%] text-gray-800 dark:text-white font-bold lg:text-[18px] text-[15px]'>Our Store</p>
          <div className='lg:w-[80%] w-[100%] text-gray-600 dark:text-gray-400 md:text-[16px] text-[13px] leading-relaxed'>
            <p>12345 Random Station</p>
            <p>Random City, State, India</p>
          </div>
          <div className='lg:w-[80%] w-[100%] text-gray-600 dark:text-gray-400 md:text-[16px] text-[13px] leading-relaxed'>
            <p>Tel: +91-9876543210</p>
            <p>Email: admin@onecart.com</p>
          </div>
          <p className='lg:w-[80%] w-[100%] text-[15px] text-gray-800 dark:text-white lg:text-[18px] mt-[10px] font-bold'>Careers at OneCart</p>
          <p className='lg:w-[80%] w-[100%] text-gray-600 dark:text-gray-400 md:text-[16px] text-[13px]'>Learn more about our teams and job openings.</p>
          <button className='px-[25px] py-[12px] flex items-center justify-center text-gray-700 dark:text-gray-300 bg-white dark:bg-[#151719] border border-gray-300 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40 hover:border-gray-400 dark:hover:border-gray-700 font-bold rounded-xl shadow-sm transition-all duration-200 cursor-pointer' >Explore Jobs</button>
        </div>
      </div>
      <NewLetterBox/>
    </div>
  )
}

export default Contact
