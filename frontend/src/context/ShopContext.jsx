import React, { createContext, useContext, useEffect, useState } from 'react'
import { authDataContext } from './AuthContext'
import axios from 'axios'
import { userDataContext } from './UserContext'
import { toast } from 'react-toastify'

 export const shopDataContext = createContext()
function ShopContext({children}) {

    let [products,setProducts] = useState([])
    let [search,setSearch] = useState('')
    let {userData} = useContext(userDataContext)
    let [showSearch,setShowSearch] = useState(false)
    let {serverUrl} = useContext(authDataContext)
    let [cartItem, setCartItem] = useState({});
    let [loading,setLoading] = useState(false)
    let [compareList, setCompareList] = useState([])
    let [wishlist, setWishlist] = useState(() => {
        const stored = localStorage.getItem('wishlist');
        return stored ? JSON.parse(stored) : [];
    });
    let [coupon, setCoupon] = useState(null);
    let [discount, setDiscount] = useState(0);

    let currency = '₹';
    let delivery_fee = 40;

    const getProducts = async () => {
        try {
            let result = await axios.get(serverUrl + "/api/product/list")
            console.log(result.data)
            setProducts(result.data)
        } catch (error) {
            console.log(error)
        }
        
    }


    const addtoCart = async (itemId , size) => {
       if (!size) {
      console.log("Select Product Size");
      return;
    }

    let cartData = structuredClone(cartItem); // Clone the product

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
  
    setCartItem(cartData);
  

    if (userData) {
      setLoading(true)
      try {
      let result = await axios.post(serverUrl + "/api/cart/add" , {itemId,size} , {withCredentials: true})
      console.log(result.data)
      toast.success("Product Added")
      setLoading(false)


       
      }
      catch (error) {
        console.log(error)
        setLoading(false)
        toast.error("Add Cart Error")
       
      }
     
    } 
    }


    const getUserCart = async () => {
      try {
        const result = await axios.post(serverUrl + '/api/cart/get',{},{ withCredentials: true })

      setCartItem(result.data)
    } catch (error) {
      console.log(error)
     



    }
      
    }
    const updateQuantity = async (itemId , size , quantity) => {
      let cartData = structuredClone(cartItem);
    cartData[itemId][size] = quantity
    setCartItem(cartData)

    if (userData) {
      try {
        await axios.post(serverUrl + "/api/cart/update", { itemId, size, quantity }, { withCredentials: true })
      } catch (error) {
        console.log(error)
        
      }
    }
      
    }
     const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        try {
          if (cartItem[items][item] > 0) {
            totalCount += cartItem[items][item]
          }
        } catch (error) {

        }
      }
    }
    return totalCount
  }

  const getCartAmount = () => {
  let totalAmount = 0;
    for (const items in cartItem) {
      let itemInfo = products.find((product) => product._id === items);
      for (const item in cartItem[items]) {
        try {
          if (cartItem[items][item] > 0) {
            totalAmount += itemInfo.price * cartItem[items][item];
          }
        } catch (error) {

        }
      }
    }
    return totalAmount
    
  }

  const addToCompare = (product) => {
    if (compareList.find((item) => item._id === product._id)) {
      toast.info("Product already in comparison");
      return;
    }
    if (compareList.length >= 3) {
      toast.warning("You can compare up to 3 products at a time");
      return;
    }
    setCompareList(prev => [...prev, product]);
    toast.success("Added to comparison");
  };

  const removeFromCompare = (productId) => {
    setCompareList(prev => prev.filter((item) => item._id !== productId));
    toast.info("Removed from comparison");
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  // Wishlist toggling
  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(prev => prev.filter(id => id !== productId));
      toast.info("Removed from wishlist");
    } else {
      setWishlist(prev => [...prev, productId]);
      toast.success("Added to wishlist ❤️");
    }
  };

  // Coupon application logic
  const applyCoupon = (code) => {
    const formattedCode = code.trim().toUpperCase();
    const subtotal = getCartAmount();
    
    if (subtotal === 0) {
      toast.error("Cart is empty");
      return false;
    }
    
    if (formattedCode === "ONECART10") {
      setCoupon("ONECART10");
      setDiscount(Math.round(subtotal * 0.1));
      toast.success("Coupon applied: 10% Off!");
      return true;
    } else if (formattedCode === "FREESHIP") {
      setCoupon("FREESHIP");
      setDiscount(delivery_fee);
      toast.success("Coupon applied: Free Delivery!");
      return true;
    } else if (formattedCode === "DISCOUNT500") {
      if (subtotal < 2000) {
        toast.error("Minimum order of ₹2000 required for DISCOUNT500");
        return false;
      }
      setCoupon("DISCOUNT500");
      setDiscount(500);
      toast.success("Coupon applied: ₹500 Off!");
      return true;
    } else {
      toast.error("Invalid Promo Code");
      return false;
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setDiscount(0);
    toast.info("Coupon removed");
  };

  // Sync wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Dynamic coupon discount sync when cart details change
  useEffect(() => {
    const subtotal = getCartAmount();
    if (subtotal === 0) {
      setCoupon(null);
      setDiscount(0);
      return;
    }
    if (coupon === "ONECART10") {
      setDiscount(Math.round(subtotal * 0.1));
    } else if (coupon === "FREESHIP") {
      setDiscount(delivery_fee);
    } else if (coupon === "DISCOUNT500") {
      if (subtotal < 2000) {
        setCoupon(null);
        setDiscount(0);
        toast.warning("Coupon DISCOUNT500 removed (Subtotal under ₹2000)");
      } else {
        setDiscount(500);
      }
    }
  }, [cartItem, products, coupon]);

  useEffect(()=>{
   getProducts()
  },[])

  useEffect(() => {
    getUserCart()
  },[])

  let value = {
    products, currency , delivery_fee,getProducts,search,setSearch,showSearch,setShowSearch,cartItem, addtoCart, getCartCount, setCartItem ,updateQuantity,getCartAmount,loading,
    compareList, addToCompare, removeFromCompare, clearCompare,
    wishlist, toggleWishlist, coupon, discount, applyCoupon, removeCoupon
  }
  return (
    <div>
    <shopDataContext.Provider value={value}>
      {children}
      </shopDataContext.Provider>
    </div>
  )
}

export default ShopContext
