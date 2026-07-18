import React from 'react'
import Title from './Title'
import { RiExchangeFundsLine } from "react-icons/ri";
import { TbRosetteDiscountCheckFilled } from "react-icons/tb";
import { BiSupport } from "react-icons/bi";
import { useTranslation } from 'react-i18next';

function OurPolicy() {
  const { t } = useTranslation();
  return (
    <div className='w-[100vw] py-[60px] flex items-center justify-start flex-col bg-[#f0f4f8] dark:bg-[#111214] border-y border-gray-200/40 dark:border-gray-800/40 gap-[40px]'>
        <div className='w-[100%] text-center'>
            <Title text1={t('policy.title1', 'OUR')} text2={t('policy.title2', 'POLICY')}/>
            <p className='w-[100%] m-auto text-[13px] md:text-[16px] px-[10px] text-gray-500 dark:text-gray-400 font-semibold'>{t('policy.subtitle')}</p>
        </div>
      <div className='w-[100%] flex items-center justify-center flex-wrap lg:gap-[50px] gap-[40px] mt-6'>
        <div className='w-[350px] max-w-[90%] flex items-center justify-center flex-col gap-[10px] p-6 bg-white dark:bg-[#151719] rounded-2xl border border-gray-150/50 dark:border-gray-800/80 shadow-sm'>
          <RiExchangeFundsLine className='md:w-[50px] w-[35px] h-[35px] md:h-[50px] text-[#0f62fe]'/>
          <p className='font-bold md:text-[20px] text-[17px] text-gray-800 dark:text-gray-200'>{t('policy.exchangeTitle')}</p>
          <p className='text-[13px] text-gray-500 dark:text-gray-400 text-center'>{t('policy.exchangeText')}</p>
        </div>
        <div className='w-[350px] max-w-[90%] flex items-center justify-center flex-col gap-[10px] p-6 bg-white dark:bg-[#151719] rounded-2xl border border-gray-150/50 dark:border-gray-800/80 shadow-sm'>
          <TbRosetteDiscountCheckFilled className='md:w-[50px] w-[35px] h-[35px] md:h-[50px] text-[#0f62fe]'/>
          <p className='font-bold md:text-[20px] text-[17px] text-gray-800 dark:text-gray-200'>{t('policy.returnTitle')}</p>
          <p className='text-[13px] text-gray-500 dark:text-gray-400 text-center'>{t('policy.returnText')}</p>
        </div>
        <div className='w-[350px] max-w-[90%] flex items-center justify-center flex-col gap-[10px] p-6 bg-white dark:bg-[#151719] rounded-2xl border border-gray-150/50 dark:border-gray-800/80 shadow-sm'>
          <BiSupport className='md:w-[50px] w-[35px] h-[35px] md:h-[50px] text-[#0f62fe]'/>
          <p className='font-bold md:text-[20px] text-[17px] text-gray-800 dark:text-gray-200'>{t('policy.supportTitle')}</p>
          <p className='text-[13px] text-gray-500 dark:text-gray-400 text-center'>{t('policy.supportText')}</p>
        </div>
      </div>
    </div>
  )
}

export default OurPolicy
