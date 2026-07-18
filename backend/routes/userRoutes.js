import express from "express"
import isAuth from "../middleware/isAuth.js"
import { getAdmin, getCurrentUser, addAddress, updateAddress, deleteAddress, setDefaultAddress } from "../controller/userController.js"
import adminAuth from "../middleware/adminAuth.js"

let userRoutes = express.Router()

userRoutes.get("/getcurrentuser",isAuth,getCurrentUser)
userRoutes.get("/getadmin",adminAuth,getAdmin)

// Saved Addresses
userRoutes.post("/address",isAuth,addAddress)
userRoutes.put("/address/:id",isAuth,updateAddress)
userRoutes.delete("/address/:id",isAuth,deleteAddress)
userRoutes.patch("/address/:id/default",isAuth,setDefaultAddress)



export default userRoutes