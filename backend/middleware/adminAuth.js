import jwt from 'jsonwebtoken'

const adminAuth = async (req,res,next) => {
    try {
        let token = null;

        if (req.headers.authorization) {
            const parts = req.headers.authorization.split(" ");
            token = parts.length === 2 && parts[0] === "Bearer" ? parts[1] : req.headers.authorization;
        }

        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }

    if(!token) {
        return res.status(401).json({message:"Not Authorized Login Again"})
    }
    
    const secret = process.env.JWT_SECRET || "fallback_super_secret_key_for_onecart_change_in_production";
    let verifyToken =  jwt.verify(token, secret)

    if(!verifyToken){
         return res.status(401).json({message:"Not Authorized Login Again, Invalid token"})
    }
    req.adminEmail = process.env.ADMIN_EMAIL

    next()
        
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({message:"Not Authorized Login Again, Invalid token"})
        }
        console.log("adminAuth error", error.message)
        return res.status(500).json({message:`adminAuth error ${error.message}`})
    }


}

export default adminAuth