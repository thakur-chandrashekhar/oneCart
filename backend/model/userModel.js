import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String
    },
    cartData:{
        type:Object,
        default:{}
    },
    otp: {
        type: String,
        default: null
    },
    otpExpiresAt: {
        type: Date,
        default: null
    },
    addresses: {
        type: Array,
        default: []
    },
    isVerified: {
        type: Boolean,
        default: false
    }
},{timestamps:true , minimize:false})

const User = mongoose.model("User",userSchema)

export default User