import React, { useContext, useState } from 'react'
import { shopDataContext } from '../context/ShopContext'
import Title from './Title'

function CartTotal() {
    const {currency, delivery_fee, getCartAmount, coupon, discount, applyCoupon, removeCoupon} = useContext(shopDataContext)
    const [couponInput, setCouponInput] = useState('')

    const subtotal = getCartAmount()
    const finalShippingFee = coupon === 'FREESHIP' ? 0 : delivery_fee
    const finalTotal = subtotal === 0 ? 0 : Math.max(0, subtotal + finalShippingFee - discount)

    const handleApply = (e) => {
      e.preventDefault()
      applyCoupon(couponInput)
    }

  return (
    <div className='w-full'>
      <div className='text-xl py-[5px]'>
        <Title text1={'CART'} text2={'TOTALS'}/>
      </div>
      <div className='flex flex-col gap-3 mt-2 text-sm p-[20px] border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50/30 dark:bg-gray-900/10'>
        <div className='flex justify-between text-gray-600 dark:text-gray-400 text-[15px] p-[5px]'>
          <p>Subtotal</p>
          <p>{currency} {subtotal}.00</p>
        </div>
        <hr className='border-gray-200 dark:border-gray-800'/>
        
        {/* Shipping Fee row */}
        <div className='flex justify-between text-gray-600 dark:text-gray-400 text-[15px] p-[5px]'>
          <p>Shipping Fee</p>
          <p className={coupon === 'FREESHIP' ? 'line-through text-gray-400 dark:text-gray-600' : ''}>
            {currency} {delivery_fee}
          </p>
        </div>
        
        {coupon === 'FREESHIP' && (
          <div className='flex justify-between text-green-600 dark:text-green-400 text-[13px] px-[5px] font-semibold -mt-2'>
            <p>Free Delivery Promo</p>
            <p>- {currency} {delivery_fee}.00</p>
          </div>
        )}
        
        {/* Coupon Discount Row */}
        {discount > 0 && coupon !== 'FREESHIP' && (
          <>
            <hr className='border-gray-200 dark:border-gray-800'/>
            <div className='flex justify-between text-green-600 dark:text-green-400 text-[15px] p-[5px] font-semibold'>
              <p>Coupon Discount ({coupon})</p>
              <p>- {currency} {discount}.00</p>
            </div>
          </>
        )}

        <hr className='border-gray-200 dark:border-gray-800'/>
        
        {/* Final Total */}
        <div className='flex justify-between text-gray-900 dark:text-white text-[16px] p-[5px] font-bold'>
          <b>Total</b>
          <b>{currency} {finalTotal}.00</b>
        </div>

        {/* Promo Code Coupon Input Section */}
        {subtotal > 0 && (
          <div className='mt-3 pt-3 border-t border-dashed border-gray-200 dark:border-gray-800'>
            {!coupon ? (
              <form onSubmit={handleApply} className='flex gap-2'>
                <input 
                  type="text" 
                  placeholder="Promo Code" 
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className='flex-1 min-w-0 h-[38px] px-3 text-[13px] bg-white dark:bg-[#151719] border border-gray-300 dark:border-gray-800 rounded-lg outline-none focus:border-[#0f62fe] dark:focus:border-[#4589ff] transition-all font-semibold'
                />
                <button 
                  type="submit"
                  className='h-[38px] px-4 bg-gray-900 dark:bg-gray-800 hover:bg-[#0f62fe] dark:hover:bg-[#0f62fe] text-white text-[13px] font-bold rounded-lg transition-all duration-200 cursor-pointer shadow-sm'
                >
                  Apply
                </button>
              </form>
            ) : (
              <div className='flex items-center justify-between bg-green-50 dark:bg-green-950/20 border border-green-200/50 dark:border-green-800/40 px-3.5 py-2 rounded-xl'>
                <div className='flex flex-col'>
                  <span className='text-[12px] font-extrabold text-green-700 dark:text-green-400 uppercase tracking-wider'>{coupon}</span>
                  <span className='text-[10px] text-green-600 dark:text-green-500 font-semibold'>Coupon Applied Successfully</span>
                </div>
                <button 
                  onClick={removeCoupon}
                  className='text-[11px] font-bold text-red-500 hover:text-red-700 hover:underline cursor-pointer'
                >
                  Remove
                </button>
              </div>
            )}
            {!coupon && (
              <p className='text-[10px] text-gray-400 dark:text-gray-500 mt-2 font-semibold'>
                💡 Tips: Try <span className='text-gray-500 dark:text-gray-400 font-bold'>ONECART10</span>, <span className='text-gray-500 dark:text-gray-400 font-bold'>FREESHIP</span>, or <span className='text-gray-500 dark:text-gray-400 font-bold'>DISCOUNT500</span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default CartTotal
