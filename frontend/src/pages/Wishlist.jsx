import React, { useContext } from 'react'
import { shopDataContext } from '../context/ShopContext'
import Title from '../component/Title'
import Card from '../component/Card'
import { useNavigate } from 'react-router-dom'
import { IoHeartOutline } from 'react-icons/io5'

function Wishlist() {
  const { wishlist, products } = useContext(shopDataContext)
  const navigate = useNavigate()

  // Filter products that are in the user's wishlist
  const wishlistProducts = products.filter(product => wishlist.includes(product._id))

  return (
    <div className='w-[99vw] min-h-[100vh] p-[20px] pb-[100px] overflow-hidden bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 transition-colors duration-300'>
      <div className='h-[8%] w-[100%] text-center mt-[90px] mb-8'>
        <Title text1={'YOUR'} text2={'WISHLIST'} />
      </div>

      {wishlistProducts.length === 0 ? (
        <div className='w-full max-w-[600px] mx-auto py-20 flex flex-col items-center justify-center bg-white dark:bg-[#151719] rounded-[24px] border border-gray-200/60 dark:border-gray-800/60 shadow-sm text-center px-6'>
          <div className='w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/20 flex items-center justify-center mb-4 text-red-500'>
            <IoHeartOutline className='w-8 h-8' />
          </div>
          <h3 className='text-[18px] font-bold text-gray-800 dark:text-white mb-2'>Your Wishlist is Empty</h3>
          <p className='text-gray-500 dark:text-gray-400 text-[14px] mb-6 max-w-[340px] leading-relaxed'>
            Save items that you like to your wishlist so you can easily purchase them later.
          </p>
          <button 
            onClick={() => navigate('/collection')}
            className='px-6 py-3 bg-[#0f62fe] hover:bg-[#004ee6] text-white text-[14px] font-bold tracking-wider rounded-xl shadow-md transition-all cursor-pointer'
          >
            Explore Catalog
          </button>
        </div>
      ) : (
        <div className='w-full max-w-[1200px] mx-auto flex items-center justify-center md:justify-start flex-wrap gap-[25px] px-4 md:px-0'>
          {wishlistProducts.map((item, index) => (
            <Card 
              key={index} 
              id={item._id} 
              name={item.name} 
              price={item.price} 
              image={item.image1} 
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist
