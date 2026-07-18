import React from 'react'
import logo from "../assets/logo.png"
import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation();
  return (
    <div className='w-[100%] md:h-[36vh] h-[21vh] mb-[77px] md:mb-[0px]'>
        <div className='w-[100%] md:h-[30vh] h-[15vh]  md:mb-[0px] bg-[#edf6ec] dark:bg-[#0c0d0e] flex items-center justify-center md:px-[50px] px-[5px]'>
            <div className='md:w-[30%] w-[35%] h-[100%] flex items-start justify-center flex-col gap-[5px]  '>
                <div className='flex items-start justify-start gap-[5px] mt-[10px] md:mt-[40px]'>
                    <img src={logo} alt=""  className='md:w-[40px] md:h-[40px] w-[30px] h-[30px]'/>
                    <p className='text-[19px] md:text-[20px] text-[black] dark:text-gray-100 font-bold'>OneCart</p>
            
                </div>
                <p className='text-[15px] text-[#1e2223] dark:text-gray-400 hidden md:block'>{t('footer.desc')}</p>
                <p className='text-[15px] text-[#1e2223] dark:text-gray-400 flex md:hidden'>Fast. Easy. Reliable. OneCart Shopping</p>
            </div>
            <div className='md:w-[25%] w-[30%] h-[100%] flex items-center justify-center flex-col text-center'>
                    <div className='flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]'>
                        <p className='text-[19px] md:text-[20px] text-[#1e2223] dark:text-gray-200 font-bold font-sans '>{t('footer.company')}</p>

                    </div>
                    <ul>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400 hidden md:block cursor-pointer'>{t('nav.home')}</li>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400 cursor-pointer '>{t('nav.about')}</li>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400 hidden md:block cursor-pointer'>Delivery</li>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400 cursor-pointer'>Privacy Policy</li>
                    </ul>
                </div>

                <div className='md:w-[25%] w-[40%]  h-[100%] flex items-center justify-center flex-col text-center '>
                     <div className='flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]'>
                        <p className='text-[19px] md:text-[20px] text-[#1e2223] dark:text-gray-200 font-bold font-sans '>{t('footer.getInTouch')}</p>

                    </div>
                     <ul>
                         <li className='text-[15px] text-[#1e2223] dark:text-gray-400'>+91-9876543210</li>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400'>contact@onecart.com</li>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400 hidden md:block'>+1-123-456-7890</li>
                        <li className='text-[15px] text-[#1e2223] dark:text-gray-400 hidden md:block'>admin@onecart.com</li>
                    </ul>
                </div>

        </div>
        <div className='w-[100%] h-[1px] bg-slate-400 dark:bg-gray-800'></div>
        <div className='w-[100%] h-[5vh] bg-[#edf6ec] dark:bg-[#0c0d0e] flex items-center justify-center text-gray-600 dark:text-gray-400 text-[12px]'>Copyright 2025@onecart.com-All Rights Reserved</div>
      
    </div>
  )
}

export default Footer
