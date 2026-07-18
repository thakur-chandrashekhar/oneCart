import React, { useContext } from 'react'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { IoHeart, IoHeartOutline } from 'react-icons/io5'

function Card({name , image , id , price}) {
    let {currency, compareList, addToCompare, removeFromCompare, wishlist, toggleWishlist} = useContext(shopDataContext)
    let navigate = useNavigate()
    const isComparing = compareList?.some((item) => item._id === id);
    const isWishlisted = wishlist?.includes(id);

  return (
    <div 
      className='group w-[280px] max-w-[95%] h-[380px] bg-white dark:bg-[#151719] border border-gray-200/60 dark:border-gray-800/80 rounded-[16px] p-[12px] cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)] flex flex-col justify-between' 
      onClick={()=>navigate(`/productdetail/${id}`)}
    >
        <div className='w-[100%] h-[75%] rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900/40 relative'>
            {/* Wishlist Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(id);
              }}
              className='absolute top-2.5 left-2.5 z-10 w-[30px] h-[30px] rounded-lg flex items-center justify-center bg-white/90 dark:bg-[#1c1d20]/90 hover:bg-white dark:hover:bg-[#1c1d20] border border-gray-200/40 dark:border-gray-800/40 shadow-sm hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer'
              aria-label="Toggle Wishlist"
            >
              {isWishlisted ? (
                <IoHeart className='w-4.5 h-4.5 text-red-500 fill-red-500' />
              ) : (
                <IoHeartOutline className='w-4.5 h-4.5 text-gray-700 dark:text-gray-300' />
              )}
            </button>

            {/* Compare Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                if (isComparing) {
                  removeFromCompare(id);
                } else {
                  addToCompare({ _id: id, name, image1: image, price });
                }
              }}
              className={`absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer shadow-sm border border-gray-200/40 dark:border-gray-800/40 ${
                isComparing 
                  ? 'bg-[#0f62fe] text-white' 
                  : 'bg-white/90 dark:bg-[#1c1d20]/90 hover:bg-white dark:hover:bg-[#1c1d20] text-gray-700 dark:text-gray-300'
              }`}
            >
              {isComparing ? 'Comparing' : '+ Compare'}
            </button>
            <img src={image} alt={name} className='w-[100%] h-[100%] object-cover group-hover:scale-105 transition-transform duration-500 ease-out'/>
        </div>
        <div className='flex flex-col justify-end mt-2 px-1'>
            <div className='text-gray-800 dark:text-gray-200 group-hover:text-[#0f62fe] text-[15px] font-bold tracking-wide truncate w-full transition-colors duration-300'>{name}</div>
            <div className='text-gray-500 dark:text-gray-400 text-[13px] font-bold mt-0.5'>{currency} {price}</div>
        </div>
    </div>
  )
}

export default Card
