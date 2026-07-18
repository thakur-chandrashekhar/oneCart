import React, { useContext, useState, useEffect } from 'react'
import logo from '../assets/logo.png'
import { IoSearchCircleOutline, IoSunnyOutline, IoMoonOutline, IoHeartOutline } from "react-icons/io5";
import { FaCircleUser } from "react-icons/fa6";
import { MdOutlineShoppingCart } from "react-icons/md";
import { userDataContext } from '../context/UserContext';
import { IoSearchCircleSharp } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { IoMdHome } from "react-icons/io";
import { HiOutlineCollection } from "react-icons/hi";
import { MdContacts } from "react-icons/md";
import axios from 'axios';
import { authDataContext } from '../context/AuthContext';
import { shopDataContext } from '../context/ShopContext';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';

function Nav() {
    const { t, i18n } = useTranslation();
    let {getCurrentUser , userData} = useContext(userDataContext)
    let {serverUrl} = useContext(authDataContext)
    let {showSearch,setShowSearch,search,setSearch,getCartCount,wishlist} = useContext(shopDataContext)
    let [showProfile,setShowProfile] = useState(false)
    let navigate = useNavigate()

    const [theme, setTheme] = useState(() => {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme) return storedTheme;
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return systemPrefersDark ? 'dark' : 'light';
    });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showInstallBtn, setShowInstallBtn] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowInstallBtn(true);

            // Pop up an interactive toast notification for installation
            toast((t) => (
              <div className="flex items-center gap-3 text-[13px] font-semibold text-gray-800 dark:text-gray-200">
                <span>📱 Install OneCart App for a faster experience!</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      e.prompt();
                      toast.dismiss(t.id);
                    }}
                    className="px-2.5 py-1 bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-lg text-[11px] font-bold cursor-pointer transition-colors shadow-sm"
                  >
                    Install
                  </button>
                  <button 
                    onClick={() => toast.dismiss(t.id)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-[14px] font-bold px-1 py-0.5 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ), {
              duration: 8000,
              position: 'top-center'
            });
        };
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        };
    }, []);

    // Safari native instructions notification hook
    useEffect(() => {
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
        if (isStandalone) return;

        const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        if (isSafari) {
            const timer = setTimeout(() => {
                toast((t) => (
                  <div className="flex flex-col gap-1 text-[12px] font-medium text-gray-800 dark:text-gray-200 max-w-[320px] relative pr-6">
                    <button 
                      onClick={() => toast.dismiss(t.id)}
                      className="absolute top-0 right-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-[14px] font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                    <span className="font-bold text-[13px] text-[#0f62fe] flex items-center gap-1.5">📱 Install OneCart Web App</span>
                    <span>To install: click <b>File</b> &rarr; <b>'Add to Dock...'</b> (on Mac) or the <b>Share</b> button &rarr; <b>'Add to Home Screen'</b> (on iPhone).</span>
                  </div>
                ), {
                  duration: 8000,
                  position: 'bottom-right'
                });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to prompt: ${outcome}`);
        setDeferredPrompt(null);
        setShowInstallBtn(false);
        setShowProfile(false);
    };

   let { logout } = useContext(userDataContext);

const handleLogout = async () => {
  await logout();        // state clear
  navigate("/login");   // redirect
};

  return (
    <div className='w-[100vw] h-[75px] bg-[#edf6ecba] dark:bg-[#0c0d0eba] backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 z-50 fixed top-0 flex items-center justify-between px-[30px] shadow-sm shadow-gray-200/30'>

        <div className='w-[30%] flex items-center justify-start gap-[10px] cursor-pointer' onClick={()=>navigate("/")}>
            <img src={logo} alt="" className='w-[32px] hover:rotate-12 transition-transform duration-300' />
            <h1 className='text-[22px] md:text-[25px] text-[#1c2a30] dark:text-gray-100 font-sans font-extrabold tracking-wider bg-gradient-to-r from-[#1c2a30] to-[#0f62fe] bg-clip-text text-transparent'>OneCart</h1>
        </div>
        <div className='w-[50%] lg:w-[40%] hidden md:flex items-center justify-center'>
            <ul className='flex items-center justify-center gap-[4px] text-gray-700 dark:text-gray-300'>
                <li className='text-[14px] font-bold tracking-wider cursor-pointer py-[8px] px-[16px] rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-800/50 hover:text-[#0f62fe] dark:hover:text-white transition-all duration-300 ease-out' onClick={()=>navigate("/")}>{t('nav.home')}</li>
                <li className='text-[14px] font-bold tracking-wider cursor-pointer py-[8px] px-[16px] rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-800/50 hover:text-[#0f62fe] dark:hover:text-white transition-all duration-300 ease-out' onClick={()=>navigate("/collection")}>{t('nav.collections')}</li>
                <li className='text-[14px] font-bold tracking-wider cursor-pointer py-[8px] px-[16px] rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-800/50 hover:text-[#0f62fe] dark:hover:text-white transition-all duration-300 ease-out' onClick={()=>navigate("/about")}>{t('nav.about')}</li>
                <li className='text-[14px] font-bold tracking-wider cursor-pointer py-[8px] px-[16px] rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-800/50 hover:text-[#0f62fe] dark:hover:text-white transition-all duration-300 ease-out' onClick={()=>navigate("/contact")}>{t('nav.contact')}</li>
            </ul>
        </div>
        <div className='w-[30%] flex items-center justify-end gap-[18px] relative'>
         <select 
           value={i18n.language} 
           onChange={(e) => {
             const selectedLng = e.target.value;
             i18n.changeLanguage(selectedLng);
             localStorage.setItem('language', selectedLng);
           }}
           className='bg-transparent border border-gray-300 dark:border-gray-800 rounded-lg text-gray-700 dark:text-gray-300 px-1 py-0.5 text-[12px] font-bold outline-none cursor-pointer hover:border-gray-400 dark:hover:border-gray-700 transition-colors'
         >
           <option value="en" className='bg-white dark:bg-[#151719] text-gray-700 dark:text-gray-300'>EN</option>
           <option value="hi" className='bg-white dark:bg-[#151719] text-gray-700 dark:text-gray-300'>HI</option>
           <option value="gu" className='bg-white dark:bg-[#151719] text-gray-700 dark:text-gray-300'>GU</option>
         </select>

         <button onClick={toggleTheme} className='text-gray-700 dark:text-gray-300 hover:text-[#0f62fe] dark:hover:text-white transition-colors p-1 cursor-pointer' aria-label="Toggle dark mode">
           {theme === 'dark' ? <IoSunnyOutline className='w-[22px] h-[22px]' /> : <IoMoonOutline className='w-[22px] h-[22px]' />}
         </button>

         {!showSearch && <IoSearchCircleOutline className='w-[32px] h-[32px] text-gray-700 dark:text-gray-300 hover:text-[#0f62fe] hover:scale-110 cursor-pointer transition-all duration-200' onClick={()=>{setShowSearch(prev=>!prev);navigate("/collection")}}/>}
         {showSearch && <IoSearchCircleSharp className='w-[32px] h-[32px] text-[#0f62fe] hover:scale-110 cursor-pointer transition-all duration-200' onClick={()=>setShowSearch(prev=>!prev)}/>}
         
         {!userData && <FaCircleUser className='w-[26px] h-[26px] text-gray-700 dark:text-gray-300 hover:text-[#0f62fe] hover:scale-110 cursor-pointer transition-all duration-200' onClick={()=>setShowProfile(prev=>!prev)}/>}
         {userData && <div className='w-[32px] h-[32px] bg-gradient-to-tr from-[#0f62fe] to-[#4589ff] text-white font-bold rounded-full flex items-center justify-center cursor-pointer hover:shadow-md hover:scale-105 transition-all duration-300 border border-white' onClick={()=>setShowProfile(prev=>!prev)}>{userData?.name.slice(0,1).toUpperCase()}</div>}
         
          <div className='relative flex items-center justify-center' onClick={()=>navigate("/wishlist")}>
            <IoHeartOutline className='w-[26px] h-[26px] text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 hover:scale-110 cursor-pointer transition-all duration-200 hidden md:block'/>
            {wishlist?.length > 0 && (
              <span className='absolute -top-1.5 -right-1.5 w-[16px] h-[16px] flex items-center justify-center bg-red-500 text-white rounded-full text-[9px] font-bold shadow-sm hidden md:flex'>{wishlist.length}</span>
            )}
          </div>

          <div className='relative flex items-center justify-center'>
           <MdOutlineShoppingCart className='w-[26px] h-[26px] text-gray-700 dark:text-gray-300 hover:text-[#0f62fe] hover:scale-110 cursor-pointer transition-all duration-200 hidden md:block' onClick={()=>navigate("/cart")}/>
           {getCartCount() > 0 && (
             <span className='absolute -top-1.5 -right-1.5 w-[16px] h-[16px] flex items-center justify-center bg-[#0f62fe] text-white rounded-full text-[9px] font-bold shadow-sm hidden md:flex animate-pulse'>{getCartCount()}</span>
           )}
         </div>
        </div>
       {showSearch && <div className='w-[100%] h-[80px] bg-[#ffffffea] dark:bg-[#0c0d0eea] backdrop-blur-md border-b border-gray-200 dark:border-gray-800 absolute top-[100%] left-0 right-0 flex items-center justify-center shadow-md transition-all duration-300'>
            <input type="text" className='lg:w-[50%] w-[80%] h-[60%] bg-gray-50 dark:bg-[#151719] border border-gray-300 dark:border-gray-800 rounded-[30px] px-[25px] placeholder:text-gray-400 text-gray-800 dark:text-gray-200 text-[15px] focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] transition-all duration-300' placeholder={t('nav.searchPlaceholder')} onChange={(e)=>{setSearch(e.target.value)}} value={search} />
        </div>}

       {showProfile && <div className='absolute w-[200px] bg-white dark:bg-[#151719] border border-gray-200 dark:border-gray-800 top-[80px] right-[30px] rounded-[12px] z-50 shadow-lg overflow-hidden transition-all duration-300'>
        <ul className='w-[100%] flex flex-col text-[14px] text-gray-700 dark:text-gray-300'>
            {showInstallBtn && (
              <li className='w-[100%] hover:bg-blue-50 dark:hover:bg-blue-950/20 hover:text-blue-600 dark:hover:text-blue-400 text-blue-500 dark:text-blue-400 font-bold px-[20px] py-[12px] cursor-pointer transition-colors duration-200 border-b border-gray-100 dark:border-gray-800' onClick={handleInstallClick}>
                Install App
              </li>
            )}
            {!userData && <li className='w-[100%] hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#0f62fe] dark:hover:text-white px-[20px] py-[12px] cursor-pointer transition-colors duration-200' onClick={()=>{
                navigate("/login");setShowProfile(false)
            }}>{t('nav.login')}</li>}
            {userData && <li className='w-[100%] hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#0f62fe] dark:hover:text-white px-[20px] py-[12px] cursor-pointer transition-colors duration-200 border-b border-gray-100 dark:border-gray-800' onClick={()=>{handleLogout();setShowProfile(false)}}>{t('nav.logout')}</li>}
            <li className='w-[100%] hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#0f62fe] dark:hover:text-white px-[20px] py-[12px] cursor-pointer transition-colors duration-200 border-b border-gray-100 dark:border-gray-800' onClick={()=>{navigate("/order");setShowProfile(false)}} >{t('nav.orders')}</li>
            <li className='w-[100%] hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#0f62fe] dark:hover:text-white px-[20px] py-[12px] cursor-pointer transition-colors duration-200' onClick={()=>{navigate("/about");setShowProfile(false)}} >{t('nav.about')}</li>
        </ul>
        </div>}
        <div className='w-[100vw] h-[75px] flex items-center justify-around px-[20px] text-[11px] font-bold tracking-wide
         fixed bottom-0 left-0 bg-[#ffffffea] dark:bg-[#0c0d0eea] backdrop-blur-xl border-t border-gray-200/80 dark:border-gray-800/80 z-50 md:hidden shadow-[0_-2px_10px_rgba(0,0,0,0.05)]'>
            <button className='text-gray-600 dark:text-gray-400 hover:text-[#0f62fe] dark:hover:text-white flex items-center justify-center flex-col gap-[4px] transition-colors duration-200' onClick={()=>navigate("/")}>
              <IoMdHome className='w-[24px] h-[24px] text-current'/> {t('nav.home')}
            </button>
            <button className='text-gray-600 dark:text-gray-400 hover:text-[#0f62fe] dark:hover:text-white flex items-center justify-center flex-col gap-[4px] transition-colors duration-200' onClick={()=>navigate("/collection")}>
              <HiOutlineCollection className='w-[24px] h-[24px] text-current'/> {t('nav.collections')}
            </button>
            <button className='text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 flex items-center justify-center flex-col gap-[4px] relative transition-colors duration-200' onClick={()=>navigate("/wishlist")}>
              <IoHeartOutline className='w-[24px] h-[24px] text-current'/> Wishlist
              {wishlist?.length > 0 && (
                <span className='absolute top-0 right-1 w-[15px] h-[15px] flex items-center justify-center bg-red-500 text-white rounded-full text-[9px] font-bold shadow-sm'>{wishlist.length}</span>
              )}
            </button>
            <button className='text-gray-600 dark:text-gray-400 hover:text-[#0f62fe] dark:hover:text-white flex items-center justify-center flex-col gap-[4px] transition-colors duration-200' onClick={()=>navigate("/contact")}>
              <MdContacts className='w-[24px] h-[24px] text-current'/> {t('nav.contact')}
            </button>
            <button className='text-gray-600 dark:text-gray-400 hover:text-[#0f62fe] dark:hover:text-white flex items-center justify-center flex-col gap-[4px] relative transition-colors duration-200' onClick={()=>navigate("/cart")}>
              <MdOutlineShoppingCart className='w-[24px] h-[24px] text-current'/> {t('nav.home')}
              {getCartCount() > 0 && (
                <span className='absolute top-0 right-0 w-[15px] h-[15px] flex items-center justify-center bg-[#0f62fe] text-white rounded-full text-[9px] font-bold shadow-sm animate-pulse'>{getCartCount()}</span>
              )}
            </button>
        </div>
    
    </div>
  )
}

export default Nav
