import React, { useContext } from 'react';
import { shopDataContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackOutline, IoCloseOutline } from 'react-icons/io5';
import Title from '../component/Title';

function Compare() {
  const { compareList, removeFromCompare, currency, addtoCart } = useContext(shopDataContext);
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    // default to the first size, or 'M'
    const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'M';
    addtoCart(product._id, size);
  };

  return (
    <div className='overflow-x-hidden relative top-[75px] bg-[#f7f8fa] dark:bg-[#0c0d0e] min-h-[100vh] text-gray-800 dark:text-gray-200 py-10 px-[5%] md:px-[10%]'>
      {/* Header back button */}
      <button 
        onClick={() => navigate(-1)} 
        className='flex items-center gap-2 text-[14px] font-bold text-gray-600 dark:text-gray-400 hover:text-[#0f62fe] dark:hover:text-white mb-6 transition-colors cursor-pointer'
      >
        <IoArrowBackOutline className='w-5 h-5' /> Back
      </button>

      <div className='w-full text-center mb-10'>
        <Title text1={"PRODUCT"} text2={"COMPARISON"} />
        <p className='text-[14px] text-gray-500 dark:text-gray-400 font-semibold'>Compare specifications, price, and details side-by-side.</p>
      </div>

      {compareList.length === 0 ? (
        <div className='w-full py-20 flex flex-col items-center justify-center bg-white dark:bg-[#151719] rounded-[24px] border border-gray-200/60 dark:border-gray-800/60 shadow-sm text-center px-4'>
          <p className='text-gray-500 dark:text-gray-400 font-bold text-[18px] mb-4'>No products selected for comparison.</p>
          <button 
            onClick={() => navigate('/collection')}
            className='px-6 py-3 bg-[#0f62fe] hover:bg-[#004ee6] text-white text-[14px] font-bold tracking-wider rounded-xl shadow-md transition-all cursor-pointer'
          >
            Browse Collections
          </button>
        </div>
      ) : (
        <div className='w-full overflow-x-auto rounded-[24px] border border-gray-200/60 dark:border-gray-800/80 bg-white dark:bg-[#151719] shadow-sm'>
          <table className='w-full min-w-[600px] border-collapse'>
            <thead>
              <tr className='border-b border-gray-200/60 dark:border-gray-800/80 bg-[#f0f4f8]/40 dark:bg-[#1c1d20]/20'>
                <th className='w-[25%] p-4 text-left font-extrabold text-[15px] text-gray-500 dark:text-gray-400 uppercase tracking-wider'>Product Details</th>
                {compareList.map((product) => (
                  <th key={product._id} className='w-[25%] p-4 text-center relative group min-w-[180px]'>
                    <button 
                      onClick={() => removeFromCompare(product._id)} 
                      className='absolute top-3 right-3 p-1 rounded-full bg-gray-100 hover:bg-red-500 dark:bg-gray-800 dark:hover:bg-red-500 text-gray-500 hover:text-white transition-all cursor-pointer'
                      aria-label="Remove item"
                    >
                      <IoCloseOutline className='w-4.5 h-4.5' />
                    </button>
                    <div className='flex flex-col items-center gap-2 mt-4'>
                      <img src={product.image1} alt={product.name} className='w-24 h-24 object-cover rounded-xl border border-gray-200/50 dark:border-gray-800/50 bg-gray-50 dark:bg-gray-900' />
                      <span className='font-bold text-[14px] line-clamp-2 text-gray-900 dark:text-gray-100 max-w-[160px]'>{product.name}</span>
                    </div>
                  </th>
                ))}
                {/* Pad columns if less than 3 products */}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <th key={i} className='w-[25%] p-4 text-center text-gray-300 dark:text-gray-700 italic text-[13px]'>Empty Slot</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Price Row */}
              <tr className='border-b border-gray-200/40 dark:border-gray-800/40'>
                <td className='p-4 font-bold text-gray-700 dark:text-gray-300 text-[14px]'>Price</td>
                {compareList.map((product) => (
                  <td key={product._id} className='p-4 text-center font-extrabold text-[#0f62fe] dark:text-[#4589ff] text-[16px]'>
                    {currency} {product.price}
                  </td>
                ))}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className='p-4 text-center text-gray-300 dark:text-gray-700'>-</td>
                ))}
              </tr>

              {/* Category Row */}
              <tr className='border-b border-gray-200/40 dark:border-gray-800/40'>
                <td className='p-4 font-bold text-gray-700 dark:text-gray-300 text-[14px]'>Category</td>
                {compareList.map((product) => (
                  <td key={product._id} className='p-4 text-center font-semibold text-gray-600 dark:text-gray-400 text-[14px]'>
                    {product.category || 'Apparel'}
                  </td>
                ))}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className='p-4 text-center text-gray-300 dark:text-gray-700'>-</td>
                ))}
              </tr>

              {/* Sizes Row */}
              <tr className='border-b border-gray-200/40 dark:border-gray-800/40'>
                <td className='p-4 font-bold text-gray-700 dark:text-gray-300 text-[14px]'>Sizes Available</td>
                {compareList.map((product) => (
                  <td key={product._id} className='p-4 text-center font-bold text-gray-600 dark:text-gray-400 text-[13px]'>
                    {product.sizes && product.sizes.length > 0 ? product.sizes.join(', ') : 'M, L, XL'}
                  </td>
                ))}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className='p-4 text-center text-gray-300 dark:text-gray-700'>-</td>
                ))}
              </tr>

              {/* Bestseller Row */}
              <tr className='border-b border-gray-200/40 dark:border-gray-800/40'>
                <td className='p-4 font-bold text-gray-700 dark:text-gray-300 text-[14px]'>Bestseller status</td>
                {compareList.map((product) => (
                  <td key={product._id} className='p-4 text-center text-[13px] font-bold'>
                    {product.bestseller ? (
                      <span className='px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50'>Bestseller</span>
                    ) : (
                      <span className='text-gray-400 dark:text-gray-600'>Regular</span>
                    )}
                  </td>
                ))}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className='p-4 text-center text-gray-300 dark:text-gray-700'>-</td>
                ))}
              </tr>

              {/* Description Row */}
              <tr className='border-b border-gray-200/40 dark:border-gray-800/40'>
                <td className='p-4 font-bold text-gray-700 dark:text-gray-300 text-[14px]'>Description</td>
                {compareList.map((product) => (
                  <td key={product._id} className='p-4 text-center text-[12px] text-gray-500 dark:text-gray-400 leading-relaxed max-w-[200px]'>
                    {product.description || 'Premium quality apparel designed for style and everyday comfort.'}
                  </td>
                ))}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className='p-4 text-center text-gray-300 dark:text-gray-700'>-</td>
                ))}
              </tr>

              {/* Action Buttons Row */}
              <tr>
                <td className='p-4 font-bold text-gray-700 dark:text-gray-300 text-[14px]'>Actions</td>
                {compareList.map((product) => (
                  <td key={product._id} className='p-4 text-center'>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className='px-4 py-2 bg-[#0f62fe] hover:bg-[#004ee6] text-white font-bold text-[12px] rounded-xl shadow-md transition-all cursor-pointer hover:scale-[1.02]'
                    >
                      Add To Cart
                    </button>
                  </td>
                ))}
                {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} className='p-4 text-center text-gray-300 dark:text-gray-700'>-</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Compare;
