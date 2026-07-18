import React, { useContext, useEffect, useState } from 'react'
import Title from '../component/Title'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { RiDeleteBin6Line } from "react-icons/ri";
import CartTotal from '../component/CartTotal';

function Cart() {
    const { products, currency, cartItem ,updateQuantity } = useContext(shopDataContext)
  const [cartData, setCartData] = useState([])
  const navigate = useNavigate()


  useEffect(() => {
    const tempData = [];
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItem[items][item],
          });
        }
      }
    }
    setCartData(tempData); 

  }, [cartItem]);
  return (
    <div className='w-[99vw] min-h-[100vh] p-[20px] pb-[100px] overflow-hidden bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 transition-colors duration-300'>
      <div className='h-[8%] w-[100%] text-center mt-[90px]'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>
 
      <div className='w-[100%] flex flex-col gap-[20px] max-w-[1000px] mx-auto mt-6'>
        {
         cartData.map((item,index)=>{
             const productData = products.find((product) => product._id === item._id);
             if (!productData) return null;
            
             return (
              <div key={index} className='w-[100%] border-b border-gray-200/50 pb-4'>
                <div className='w-[100%] flex items-center gap-6 bg-white py-[15px] px-[20px] rounded-2xl relative border border-gray-200/60 shadow-sm'>
                    <img className='w-[80px] h-[80px] rounded-xl object-cover border border-gray-100' src={productData.image1} alt="" />
                    <div className='flex items-start justify-center flex-col gap-[5px] flex-1 pr-[120px] md:pr-[200px]'>
                      <p className='md:text-[20px] text-[16px] font-bold text-gray-800 truncate w-full'>{productData.name}</p>
                      <div className='flex items-center gap-[15px]'>
                        <p className='text-[16px] font-extrabold text-gray-900'>{currency} {productData.price}</p>
                        <p className='w-[32px] h-[32px] text-[13px] text-gray-700 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-300 font-bold'>{item.size}</p>
                      </div>
                    </div>
                    <input 
                      type="number" 
                      min={1} 
                      defaultValue={item.quantity} 
                      className='md:max-w-20 max-w-14 md:px-2 md:py-2 py-[5px] px-[8px] text-gray-800 text-[15px] font-semibold bg-white absolute md:top-[30%] top-[40%] right-[60px] md:right-[150px] border border-gray-300 focus:border-[#0f62fe] focus:outline-none rounded-xl'  
                      onChange={(e)=> (e.target.value === '' || e.target.value === '0') ? null  :  updateQuantity(item._id,item.size,Number(e.target.value))} 
                    />
 
                    <RiDeleteBin6Line 
                      className='text-red-500 hover:text-red-700 w-[22px] h-[22px] absolute top-[40%] right-6 cursor-pointer transition-colors duration-200' 
                      onClick={()=>updateQuantity(item._id,item.size,0)}
                    />
                </div>
              </div>
             )
         })
        }
      </div>
 
      <div className='flex justify-center md:justify-start items-end mt-12 max-w-[1000px] mx-auto'>
        <div className='w-full sm:w-[450px] bg-white p-6 rounded-2xl border border-gray-200/60 shadow-sm'>
            <CartTotal/>
            <button className='w-full text-[16px] hover:bg-[#004ee6] cursor-pointer bg-[#0f62fe] py-[12px] rounded-xl text-white flex items-center justify-center font-bold tracking-wider shadow-md shadow-blue-500/10 mt-6 transition-all duration-300' onClick={()=>{
                if (cartData.length > 0) {
                  navigate("/placeorder");
                } else {
                  console.log("Your cart is empty!");
                }
            }}>
                PROCEED TO CHECKOUT
            </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
