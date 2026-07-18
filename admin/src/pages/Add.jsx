import React, { useContext } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import upload from '../assets/upload image.jpg'
import { useState } from 'react'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../component/Loading'

function Add() {
  let [image1,setImage1] = useState(false)
  let [image2,setImage2] = useState(false)
  let [image3,setImage3] = useState(false)
  let [image4,setImage4] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Men")
  const [price, setPrice] = useState("")
  const [subCategory, setSubCategory] = useState("TopWear")
  const [bestseller, setBestSeller] = useState(false)
  const [sizes,setSizes] = useState([])
  const [loading,setLoading] = useState(false)
  let {serverUrl} = useContext(authDataContext)

  const handleAddProduct = async (e) => {
    setLoading(true)
    e.preventDefault()
    try {
      let formData = new FormData()
      formData.append("name",name)
      formData.append("description",description)
      formData.append("price",price)
      formData.append("category",category)
      formData.append("subCategory",subCategory)
      formData.append("bestseller",bestseller)
      formData.append("sizes",JSON.stringify(sizes))
      formData.append("image1",image1)
      formData.append("image2",image2)
      formData.append("image3",image3)
      formData.append("image4",image4)

      let result = await axios.post(serverUrl + "/api/product/addproduct" , formData, {withCredentials:true} )

      console.log(result.data)
      toast.success("ADD Product Successfully")
      setLoading(false)

      if(result.data){
        setName("")
        setDescription("")
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice("")
        setBestSeller(false)
        setCategory("Men")
        setSubCategory("TopWear")
        setSizes([])
      }
    } catch (error) {
       console.log(error)
       setLoading(false)
       toast.error("Add Product Failed")
    }
  }

  return (
    <div className='w-[100vw] min-h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 overflow-x-hidden relative transition-colors duration-300'>
      <Nav/>
      <Sidebar/>

      <div className='w-[78vw] absolute left-[20%] pt-[110px] pb-[40px] pr-[4%]'>
        <form action="" onSubmit={handleAddProduct} className='w-[100%] max-w-[800px] flex flex-col gap-6'>
          <div className='text-[26px] md:text-[30px] font-extrabold text-gray-900 dark:text-white tracking-wide mb-2'>Add New Product</div>

          <div className='flex items-start justify-center flex-col gap-[8px]'>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>
              Upload Images
            </p>
            <div className='flex items-center justify-start gap-4'>
              {[image1, image2, image3, image4].map((img, idx) => {
                const setImgFunc = [setImage1, setImage2, setImage3, setImage4][idx];
                return (
                  <label key={idx} htmlFor={`image${idx + 1}`} className='w-[70px] h-[70px] md:w-[90px] md:h-[90px] cursor-pointer hover:border-[#0f62fe] dark:hover:border-[#4589ff] transition-colors border border-gray-300 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-[#151719] shadow-sm flex items-center justify-center p-1.5'>
                    <img src={!img ? upload : URL.createObjectURL(img)} alt="" className='w-full h-full object-cover rounded-lg' />
                    <input
                      type="file"
                      id={`image${idx + 1}`}
                      hidden
                      onChange={(e) => setImgFunc(e.target.files[0])}
                    />
                  </label>
                );
              })}
            </div>
          </div>

          <div className='flex flex-col gap-[8px]'>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>
              Product Name
            </p>
            <input 
              type="text" 
              placeholder="Type here"
              className='w-[600px] max-w-[100%] h-[46px] rounded-xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-[#151719] px-[20px] text-[15px] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] hover:border-gray-400 dark:hover:border-gray-700 shadow-sm transition-all' 
              onChange={(e)=>setName(e.target.value)} 
              value={name} 
              required
            />
          </div>

          <div className='flex flex-col gap-[8px]'>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>
              Product Description
            </p>
            <textarea 
              placeholder="Type here"
              className='w-[600px] max-w-[100%] h-[120px] rounded-xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-[#151719] px-[20px] py-[12px] text-[15px] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] hover:border-gray-400 dark:hover:border-gray-700 shadow-sm transition-all resize-none' 
              onChange={(e)=>setDescription(e.target.value)} 
              value={description} 
              required 
            />
          </div>

          <div className='flex items-center gap-[20px] flex-wrap'>
            <div className='flex flex-col gap-[8px] min-w-[200px]'>
              <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>Product Category</p>
              <select 
                className='bg-white dark:bg-[#151719] border border-gray-300 dark:border-gray-800 w-[180px] px-4 py-2.5 rounded-xl text-[14px] text-gray-700 dark:text-gray-300 font-semibold focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none hover:border-gray-400 dark:hover:border-gray-700 shadow-sm transition-colors' 
                onChange={(e)=>setCategory(e.target.value)}
                value={category}
              >
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
              </select>
            </div>
            <div className='flex flex-col gap-[8px] min-w-[200px]'>
              <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>Sub-Category</p>
              <select 
                className='bg-white dark:bg-[#151719] border border-gray-300 dark:border-gray-800 w-[180px] px-4 py-2.5 rounded-xl text-[14px] text-gray-700 dark:text-gray-300 font-semibold focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none hover:border-gray-400 dark:hover:border-gray-700 shadow-sm transition-colors' 
                onChange={(e)=>setSubCategory(e.target.value)}
                value={subCategory}
              >
                <option value="TopWear">TopWear</option>
                <option value="BottomWear">BottomWear</option>
                <option value="WinterWear">WinterWear</option>
              </select>
            </div>
          </div>

          <div className='flex flex-col gap-[8px]'>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>
              Product Price (INR)
            </p>
            <input 
              type="number" 
              placeholder="₹ 2000"
              className='w-[600px] max-w-[100%] h-[46px] rounded-xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-[#151719] px-[20px] text-[15px] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:border-[#0f62fe] dark:focus:border-[#4589ff] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] hover:border-gray-400 dark:hover:border-gray-700 shadow-sm transition-all' 
              onChange={(e)=>setPrice(e.target.value)} 
              value={price} 
              required
            />
          </div>

          <div className='flex flex-col gap-[8px]'>
            <p className='text-[15px] font-bold text-gray-800 dark:text-gray-300'>Product Size</p>
            <div className='flex items-center justify-start gap-2.5 flex-wrap'>
              {["S", "M", "L", "XL", "XXL"].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`px-4 py-2.5 rounded-xl text-[14px] font-bold border transition cursor-pointer
                    ${sizes.includes(sz) 
                      ? "bg-[#0f62fe] text-white border-[#0f62fe] shadow-sm shadow-blue-500/10" 
                      : "bg-white dark:bg-[#151719] text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40"}`} 
                  onClick={()=>setSizes(prev => prev.includes(sz) ? prev.filter(item => item !== sz) : [...prev , sz])}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className='flex items-center justify-start gap-2.5 mt-2'>
            <input 
              type="checkbox" 
              id='checkbox' 
              className='w-5 h-5 rounded border-gray-300 dark:border-gray-800 text-[#0f62fe] focus:ring-[#0f62fe] cursor-pointer' 
              onChange={()=>setBestSeller(prev => !prev)}
              checked={bestseller}
            />
            <label htmlFor="checkbox" className='text-[14px] font-bold text-gray-700 dark:text-gray-300 cursor-pointer'>
              Add to BestSeller Collection
            </label>
          </div>

          <button className='w-full sm:w-auto min-w-[180px] py-3.5 px-6 rounded-xl bg-[#0f62fe] hover:bg-[#004ee6] text-white font-bold text-[15px] flex items-center justify-center gap-[10px] shadow-md shadow-blue-500/15 cursor-pointer active:scale-95 transition-all mt-4'>
            {loading ? <Loading/> : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Add;
