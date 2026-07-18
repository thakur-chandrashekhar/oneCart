import React from 'react'

function Title({text1 ,text2}) {
  return (
    <div className='flex flex-col items-center justify-center text-center mb-6'>
      <h2 className='text-[26px] md:text-[34px] font-extrabold tracking-wide text-gray-800 dark:text-gray-100 uppercase'>
        {text1} <span className='text-[#1062fe] bg-gradient-to-r from-[#1062fe] to-[#4589ff] bg-clip-text text-transparent'>{text2}</span>
      </h2>
      <div className='flex items-center gap-1.5 mt-1.5'>
        <div className='w-6 h-[3px] bg-[#1062fe] rounded-full'></div>
        <div className='w-12 h-[3px] bg-gradient-to-r from-[#1062fe] to-transparent rounded-full'></div>
      </div>
    </div>
  )
}

export default Title
