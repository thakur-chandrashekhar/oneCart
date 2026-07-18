import express from "express"
import { adminLogin, googleLogin, login, logOut, registration, verifyOtp, resendOtp, forgotPassword, resetPassword, loginWithOtp } from "../controller/authController.js"

const authRoutes = express.Router()

authRoutes.post("/registration",registration)
authRoutes.post("/login",login)
authRoutes.post("/login-with-otp",loginWithOtp)
authRoutes.post("/verify-otp",verifyOtp)
authRoutes.post("/resend-otp",resendOtp)
authRoutes.post("/forgot-password",forgotPassword)
authRoutes.post("/reset-password",resetPassword)
authRoutes.get("/logout",logOut)
authRoutes.post("/googlelogin",googleLogin)
authRoutes.post("/adminlogin",adminLogin)




export default authRoutes