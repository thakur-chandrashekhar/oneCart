import React from 'react'
import Title from '../component/Title'
import about from '../assets/about.jpg'
import NewLetterBox from '../component/NewLetterBox'

function About() {
  return (
    <div className='w-[99vw] min-h-[100vh] flex items-center justify-center flex-col bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-700 dark:text-gray-300 gap-[50px] pt-[100px] pb-[40px] transition-colors duration-300'>
      <Title text1={'ABOUT'} text2={'US'}/>
      <div className='w-[100%] flex items-center justify-center flex-col lg:flex-row gap-6'>

        <div className='lg:w-[50%] w-[100%] flex items-center justify-center '>
          <img src={about} alt="" className='lg:w-[65%] w-[80%] shadow-md shadow-gray-200/50 dark:shadow-none rounded-2xl' />
        </div>
        <div className='lg:w-[50%] w-[80%] flex items-start justify-center gap-[20px] flex-col mt-[20px] lg:mt-[0px]'>
          <p className='lg:w-[80%] w-[100%] text-gray-600 dark:text-gray-400 md:text-[16px] text-[13px] leading-relaxed'>
            OneCart born for smart, seamless shopping—created to deliver quality products, trending styles, and everyday essentials in one place. With reliable service, fast delivery, and great value, OneCart makes your online shopping experience simple, satisfying, and stress-free.
          </p>
          <p className='lg:w-[80%] w-[100%] text-gray-600 dark:text-gray-400 md:text-[16px] text-[13px] leading-relaxed'>
             modern shoppers—combining style, convenience, and affordability. Whether it’s fashion, essentials, or trends, we bring everything you need to one trusted platform with fast delivery, easy returns, and a customer-first shopping experience you’ll love.
          </p>
          <p className='lg:w-[80%] w-[100%] text-[16px] text-gray-800 dark:text-white lg:text-[18px] mt-[10px] font-bold'>Our Mission</p>
          <p className='lg:w-[80%] w-[100%] text-gray-600 dark:text-gray-400 md:text-[16px] text-[13px] leading-relaxed'>
            Our mission is to redefine online shopping by delivering quality, affordability, and convenience. OneCart connects customers with trusted products and brands, offering a seamless, customer-focused experience that saves time, adds value, and fits every lifestyle and need.
          </p>
        </div>
      </div>
      <div className='w-[100%] flex items-center justify-center flex-col gap-[10px]'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
        <div className='w-[80%] flex items-center justify-center lg:flex-row flex-col gap-6 py-[20px]'>

          <div className='lg:w-[33%] w-[90%] h-[230px] border border-gray-200/60 dark:border-gray-800/80 flex items-center justify-center gap-[15px] flex-col px-[30px] py-[10px] text-gray-600 dark:text-gray-400 bg-white dark:bg-[#151719] rounded-2xl shadow-sm'>
            <b className='text-[18px] font-bold text-[#0f62fe] dark:text-[#4589ff]'>Quality Assurance</b>
            <p className='text-[13px] text-gray-500 dark:text-gray-400 text-center leading-relaxed'>We guarantee quality through strict checks, reliable sourcing, and a commitment to customer satisfaction always.</p>
          </div>
          <div className='lg:w-[33%] w-[90%] h-[230px] border border-gray-200/60 dark:border-gray-800/80 flex items-center justify-center gap-[15px] flex-col px-[30px] py-[10px] text-gray-600 dark:text-gray-400 bg-white dark:bg-[#151719] rounded-2xl shadow-sm'>
            <b className='text-[18px] font-bold text-[#0f62fe] dark:text-[#4589ff]'>Convenience</b>
            <p className='text-[13px] text-gray-500 dark:text-gray-400 text-center leading-relaxed'>
             Shop easily with fast delivery, simple navigation, secure checkout, and everything you need in one place.
            </p>
          </div>
          <div className='lg:w-[33%] w-[90%] h-[230px] border border-gray-200/60 dark:border-gray-800/80 flex items-center justify-center gap-[15px] flex-col px-[30px] py-[10px] text-gray-600 dark:text-gray-400 bg-white dark:bg-[#151719] rounded-2xl shadow-sm'>
            <b className='text-[18px] font-bold text-[#0f62fe] dark:text-[#4589ff]'>Exceptional Support</b>
            <p className='text-[13px] text-gray-500 dark:text-gray-400 text-center leading-relaxed'>
               Our dedicated support team ensures quick responses, helpful solutions, and a smooth shopping experience every time.
            </p>
          </div>
        </div>
      </div>
      <NewLetterBox/>
    </div>
  )
}

export default About
