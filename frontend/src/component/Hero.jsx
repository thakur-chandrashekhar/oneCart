import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Hero({heroData,heroCount,setHeroCount}) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className='flex flex-col items-start justify-center bg-white/85 dark:bg-[#151719]/90 backdrop-blur-md border border-white/60 dark:border-gray-800/80 rounded-[24px] p-[20px] md:p-[40px] shadow-[0_12px_30px_rgba(0,0,0,0.04)] max-w-[550px] transition-all duration-500'>
        <div className='text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#0f62fe] uppercase mb-2'>
          EXCLUSIVES 2026
        </div>
        <h2 className='text-[20px] md:text-[34px] lg:text-[44px] font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4 min-h-[70px] md:min-h-[140px]'>
          {heroData.text1} <span className='text-[#0f62fe] bg-gradient-to-r from-[#0f62fe] to-[#4589ff] bg-clip-text text-transparent block'>{heroData.text2}</span>
        </h2>
        <p className='text-gray-600 dark:text-gray-400 text-[11px] md:text-sm mb-6 max-w-[400px] leading-relaxed hidden sm:block'>
          Experience the evolution of premium street fashion. Curated, bold, and crafted to define your unique style.
        </p>
        
        <button 
          onClick={()=>navigate("/collection")}
          className='px-5 py-2.5 md:px-6 md:py-3 bg-[#0f62fe] hover:bg-[#004ee6] text-white text-[12px] md:text-[14px] font-bold tracking-wider rounded-xl shadow-[0_4px_12px_rgba(15,98,254,0.25)] hover:shadow-[0_6px_20px_rgba(15,98,254,0.35)] transition-all duration-300 hover:scale-[1.02] active:scale-95 mb-6 md:mb-8 cursor-pointer'
        >
          {t('home.explore')}
        </button>

        {/* Slide indicators */}
        <div className='flex items-center justify-start gap-[8px]'>
          {[0, 1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setHeroCount(num)}
              className={`h-[4px] rounded-full transition-all duration-500 cursor-pointer ${
                heroCount === num 
                  ? "w-8 bg-[#0f62fe] shadow-[0_1px_6px_rgba(15,98,254,0.3)]" 
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${num + 1}`}
            />
          ))}
        </div>
    </div>
  )
}

export default Hero
