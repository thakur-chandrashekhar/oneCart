import jwt from "jsonwebtoken"

export const genToken = (userId) => {
   try {
     const secret = process.env.JWT_SECRET || "fallback_super_secret_key_for_onecart_change_in_production";
     let token = jwt.sign({userId} , secret , {expiresIn:"7d"})
     return token
   } catch (error) {
     console.log("token signing error:", error);
     throw error;
   }
}

export const genToken1 = (email) => {
   try {
     const secret = process.env.JWT_SECRET || "fallback_super_secret_key_for_onecart_change_in_production";
     let token = jwt.sign({email} , secret , {expiresIn:"7d"})
     return token
   } catch (error) {
     console.log("token signing error:", error);
     throw error;
   }
}
