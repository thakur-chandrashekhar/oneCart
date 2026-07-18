import React, { useContext } from 'react'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { IoCloseCircleOutline } from 'react-icons/io5'

function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useContext(shopDataContext);
  const navigate = useNavigate();

  if (!compareList || compareList.length === 0) return null;

  return (
    <div className='fixed bottom-[75px] md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-[650px] bg-white/95 dark:bg-[#151719]/95 backdrop-blur-md border border-gray-200/80 dark:border-gray-800/80 rounded-2xl py-3 px-4 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] flex items-center justify-between gap-4 animate-slide-up transition-all duration-300'>
      <div className='flex items-center gap-3 overflow-x-auto py-1 scrollbar-none'>
        {compareList.map((product) => (
          <div key={product._id} className='relative w-12 h-12 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 flex-shrink-0 group'>
            <img src={product.image1} alt={product.name} className='w-full h-full object-cover rounded-lg' />
            <button 
              onClick={() => removeFromCompare(product._id)} 
              className='absolute -top-1.5 -right-1.5 text-gray-500 hover:text-red-500 bg-white dark:bg-[#1c1d20] rounded-full p-0.5 shadow-sm transition-colors cursor-pointer'
              aria-label="Remove from comparison"
            >
              <IoCloseCircleOutline className='w-4.5 h-4.5' />
            </button>
          </div>
        ))}
        {compareList.length < 3 && (
          <div className='w-12 h-12 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-800 flex items-center justify-center text-[10px] text-gray-400 font-bold flex-shrink-0'>
            + {3 - compareList.length}
          </div>
        )}
      </div>

      <div className='flex items-center gap-3 flex-shrink-0'>
        <button 
          onClick={clearCompare} 
          className='text-[12px] font-bold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer transition-colors'
        >
          Clear
        </button>
        <button 
          onClick={() => navigate('/compare')}
          disabled={compareList.length < 2}
          className={`px-4 py-2 rounded-xl text-[12px] font-bold tracking-wider transition-all duration-300 ${
            compareList.length >= 2 
              ? 'bg-[#0f62fe] hover:bg-[#004ee6] text-white shadow-md shadow-blue-500/20 hover:scale-[1.02] cursor-pointer' 
              : 'bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
          }`}
        >
          Compare ({compareList.length})
        </button>
      </div>
    </div>
  );
}

export default CompareBar;
