import React, { useContext, useEffect, useState } from 'react'
import { FaChevronRight } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import Title from '../component/Title';
import { shopDataContext } from '../context/ShopContext';
import Card from '../component/Card';

function Collections() {

    let [showFilter,setShowFilter] = useState(false)
    let {products,search,showSearch,currency} = useContext(shopDataContext)
    let [maxPrice, setMaxPrice] = useState(5000)
    let [filterProduct,setFilterProduct] = useState([])
    let [category,setCaterory] = useState([])
    let [subCategory,setSubCaterory] = useState([])
    let [sortType,SetSortType] = useState("relavent")

    const toggleCategory = (e) =>{
        if(category.includes(e.target.value)){
            setCaterory(prev => prev.filter(item => item !== e.target.value))
        }else
         {
            setCaterory(prev => [...prev,e.target.value])
         }
    }

    const toggleSubCategory = (e) =>{
         if(subCategory.includes(e.target.value)){
            setSubCaterory(prev => prev.filter(item => item !== e.target.value))
        }else
         {
            setSubCaterory(prev => [...prev,e.target.value])
         }
    }

    const applyFilter = ()=>{
        let productCopy = products.slice()

        if(showSearch && search){
            productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
        }
        if(category.length > 0)
        {
            productCopy = productCopy.filter(item => category.includes(item.category))
        }
        if(subCategory.length > 0)
        {
            productCopy = productCopy.filter(item => subCategory.includes(item.subCategory))
        }
        // Filter by Price Range
        productCopy = productCopy.filter(item => item.price <= maxPrice)
        setFilterProduct(productCopy)

    }


    const sortProducts = (e)=>{
        let fbCopy = filterProduct.slice()

        switch(sortType){
         case 'low-high':
            setFilterProduct(fbCopy.sort((a,b)=>(a.price - b.price)))
        break;

         case 'high-low':
            setFilterProduct(fbCopy.sort((a,b)=>(b.price - a.price)))
        break;
        default:
            applyFilter()
        break;
        }

    }

    useEffect(()=>{
        sortProducts()
    },[sortType])


    useEffect(()=>{
    setFilterProduct(products)
    },[products])

    useEffect(()=>{
        applyFilter()
    },[category,subCategory,search ,showSearch, maxPrice])






  return (
    <div className='w-[99vw] min-h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 flex items-start flex-col md:flex-row justify-start pt-[100px] overflow-x-hidden z-[2] pb-[110px] transition-colors duration-300'>
      <div className={`md:w-[30vw] lg:w-[20vw] w-[100vw] md:min-h-[100vh] ${showFilter ? "h-[45vh]" :"h-[8vh]"} p-[20px] md:border-r border-gray-200 dark:border-gray-800/80 text-gray-800 dark:text-gray-200 lg:fixed`}>
        <p className='text-[22px] font-bold flex gap-[5px] items-center justify-start cursor-pointer tracking-wider text-[#0f62fe] dark:text-[#4589ff]' onClick={()=>setShowFilter(prev=>!prev)}>FILTERS
            {!showFilter && <FaChevronRight className='text-[16px] md:hidden'  />}
           {showFilter && <FaChevronDown className='text-[16px] md:hidden'  />}
        </p>
 
        <div className={`border border-gray-200/85 dark:border-gray-800/80 pl-5 py-4 mt-6 rounded-2xl bg-white dark:bg-[#151719] shadow-sm ${showFilter ? "" : "hidden"} md:block`}>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-200 tracking-wider mb-2'>CATEGORIES</p>
            <div className='flex flex-col gap-[8px] mt-2'>
                <label className='flex items-center gap-[10px] text-[14px] text-gray-600 dark:text-gray-400 font-medium cursor-pointer'> <input type="checkbox" value={'Men'} className='w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe]' onChange={toggleCategory} /> Men</label>
                <label className='flex items-center gap-[10px] text-[14px] text-gray-600 dark:text-gray-400 font-medium cursor-pointer'> <input type="checkbox" value={'Women'} className='w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe]' onChange={toggleCategory} /> Women</label>
                <label className='flex items-center gap-[10px] text-[14px] text-gray-600 dark:text-gray-400 font-medium cursor-pointer'> <input type="checkbox" value={'Kids'} onChange={toggleCategory} className='w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe]' /> Kids</label>
            </div>
        </div>
        <div className={`border border-gray-200/85 dark:border-gray-800/80 pl-5 py-4 mt-6 rounded-2xl bg-white dark:bg-[#151719] shadow-sm ${showFilter ? "" : "hidden"} md:block`}>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-200 tracking-wider mb-2'>SUB-CATEGORIES</p>
            <div className='flex flex-col gap-[8px] mt-2'>
                <label className='flex items-center gap-[10px] text-[14px] text-gray-600 dark:text-gray-400 font-medium cursor-pointer'> <input type="checkbox" value={'TopWear'} className='w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe]' onChange={toggleSubCategory} /> TopWear</label>
                <label className='flex items-center gap-[10px] text-[14px] text-gray-600 dark:text-gray-400 font-medium cursor-pointer'> <input type="checkbox" value={'BottomWear'} className='w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe]' onChange={toggleSubCategory} /> BottomWear</label>
                <label className='flex items-center gap-[10px] text-[14px] text-gray-600 dark:text-gray-400 font-medium cursor-pointer'> <input type="checkbox" value={'WinterWear'} className='w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe]' onChange={toggleSubCategory} /> WinterWear</label>
            </div>
        </div>
        
        {/* Price Range Filter Card */}
        <div className={`border border-gray-200/85 dark:border-gray-800/80 pl-5 pr-5 py-4 mt-6 rounded-2xl bg-white dark:bg-[#151719] shadow-sm ${showFilter ? "" : "hidden"} md:block`}>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-200 tracking-wider mb-2'>PRICE RANGE</p>
            <div className='flex flex-col gap-2 mt-2'>
                <div className='flex justify-between items-center text-[13px] font-bold text-[#0f62fe] dark:text-[#4589ff]'>
                    <span>Up to:</span>
                    <span>{currency} {maxPrice}</span>
                </div>
                <input 
                    type="range" 
                    min="0" 
                    max="5000" 
                    step="100"
                    value={maxPrice} 
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className='w-full h-1.5 bg-gray-200 dark:bg-gray-850 rounded-lg appearance-none cursor-pointer accent-[#0f62fe]'
                />
                <div className='flex justify-between text-[11px] text-gray-450 dark:text-gray-500 font-semibold mt-1'>
                    <span>{currency} 0</span>
                    <span>{currency} 5,000+</span>
                </div>
            </div>
        </div>
      </div>
      <div className='lg:pl-[22%] md:py-[10px] w-full'>
        <div className='md:w-[75vw] w-[100vw] flex justify-between items-start md:items-center flex-col md:flex-row px-4 md:px-[20px] gap-4 mb-6'>
            <div className='self-center md:self-auto'><Title text1={"ALL"} text2={"COLLECTIONS"}/></div>
 
            <select name="" id="" className='bg-white dark:bg-[#151719] w-[100%] md:w-[220px] h-[45px] px-[15px] text-[14px] text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-300 dark:border-gray-800 focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none hover:border-gray-400 dark:hover:border-gray-700 transition-colors shadow-sm' onChange={(e)=>SetSortType(e.target.value)}>
                <option value="relavent">Sort By: Relevant</option>
                <option value="low-high">Sort By: Low to High</option>
                <option value="high-low">Sort By: High to Low</option>
            </select>
        </div>
        <div className='lg:w-[75vw] md:w-[60vw] w-[100vw] min-h-[70vh] flex items-center justify-center md:justify-start flex-wrap gap-[25px] px-4 md:px-0'>
            {
             filterProduct.map((item,index)=>(
                <Card key={index} id={item._id} name={item.name} price={item.price} image={item.image1}/>
             ))
            }
        </div>
      </div>
    </div>
  )
}

export default Collections