import React from 'react'
import { useTranslation } from 'react-i18next'

function NewLetterBox() {
    const { t } = useTranslation();
    const handleSubmit = (e)=>{
        e.preventDefault()
    }
  return (
    <div className='w-[100%] py-[60px] bg-[#edf6ec]/40 dark:bg-[#0c0d0e]/30 border-t border-gray-200/50 dark:border-gray-800/50 flex items-center justify-center gap-[12px] flex-col'>
      <p className='md:text-[28px] text-[20px] text-gray-800 dark:text-gray-200 font-extrabold px-[20px] text-center'>{t('newsletter.title')}</p>
      <p className='md:text-[15px] text-[13px] text-center text-gray-500 dark:text-gray-400 font-medium px-[20px] max-w-[600px]'>{t('newsletter.desc')}</p>
      <form action="" onSubmit={handleSubmit} className='w-[100%] flex items-center justify-center mt-[15px] gap-[12px] px-[20px]'>
        <input type="email" placeholder={t('newsletter.placeholder')} className='placeholder:text-gray-400 bg-white dark:bg-[#151719] border border-gray-300 dark:border-gray-800 w-[450px] max-w-[65%] h-[45px] px-[20px] rounded-xl focus:border-[#0f62fe] focus:outline-none shadow-sm text-gray-800 dark:text-gray-200' required />
        <button type='submit' className='text-[14px] md:text-[15px] px-[20px] md:px-[30px] h-[45px] hover:bg-[#004ee6] cursor-pointer bg-[#0f62fe] text-white flex items-center justify-center font-bold rounded-xl shadow-sm transition-colors duration-200'>{t('newsletter.button')}</button>
      </form>
    </div>
  )
}

export default NewLetterBox
