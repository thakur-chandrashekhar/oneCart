import React, { useEffect, useState } from 'react'
import Backgound from '../component/Backgound'
import Hero from '../component/Hero'
import Product from './Product'
import OurPolicy from '../component/OurPolicy'
import NewLetterBox from '../component/NewLetterBox'
import Footer from '../component/Footer'
import { useTranslation } from 'react-i18next'


function Home() {
  const { t } = useTranslation();
  let heroData=[
    {text1: t('home.slide1_t1'), text2: t('home.slide1_t2')},
    {text1: t('home.slide2_t1'), text2: t('home.slide2_t2')},
    {text1: t('home.slide3_t1'), text2: t('home.slide3_t2')},
    {text1: t('home.slide4_t1'), text2: t('home.slide4_t2')}
  ]

  let [heroCount,setHeroCount] = useState(0)

  useEffect(()=>{
    let interval = setInterval(()=>{
      setHeroCount(prevCount => (prevCount === 3 ? 0 : prevCount + 1));
    },3000);
    return () => clearInterval(interval)
  },[])
  
  return (
    <div className='overflow-x-hidden relative top-[75px] bg-[#f7f8fa] dark:bg-[#0c0d0e] min-h-[100vh] text-gray-800 dark:text-gray-200'>
      {/* Ambient Background Glow Orbs */}
      <div className='absolute top-[15%] left-[5%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] rounded-full bg-[#ebdcb9]/20 dark:bg-[#ebdcb9]/5 filter blur-[80px] md:blur-[140px] pointer-events-none z-0 animate-float-slow'></div>
      <div className='absolute top-[50%] right-[5%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-[#edf6ec]/30 dark:bg-[#edf6ec]/5 filter blur-[95px] md:blur-[150px] pointer-events-none z-0 animate-float-slower'></div>
      <div className='absolute bottom-[15%] left-[10%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-[#f0ece3]/25 dark:bg-[#f0ece3]/5 filter blur-[70px] md:blur-[120px] pointer-events-none z-0 animate-float-slow'></div>

      <div className='relative w-[100vw] lg:h-[90vh] md:h-[60vh] h-[50vh] bg-gradient-to-r from-[#f3ece0] to-[#e8dfd3] dark:from-[#1b1c1e] dark:to-[#121314] overflow-hidden flex items-center justify-start px-[5%] md:px-[10%] z-10 border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm'>
        {/* Background Cover Slide */}
        <div className='absolute inset-0 w-full h-full z-0 opacity-65 md:opacity-80 transition-opacity duration-1000 dark:opacity-30 dark:mix-blend-luminosity'>
          <Backgound heroCount={heroCount}/>
        </div>
        {/* Soft Vignette Overlay to ensure high contrast/readability */}
        <div className='absolute inset-0 bg-gradient-to-r from-[#f3ece0]/30 dark:from-[#1b1c1e]/40 via-transparent to-transparent z-10'></div>
        
        {/* Hero content overlay */}
        <div className='relative z-20 w-full flex justify-start items-center'>
          <Hero
            heroCount={heroCount}
            setHeroCount={setHeroCount}
            heroData={heroData[heroCount]}
          />
        </div>
      </div>
      <Product/>
      <OurPolicy/>
      <NewLetterBox/>
      <Footer/>
    </div>
  )
}

export default Home
