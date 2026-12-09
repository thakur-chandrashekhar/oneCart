import jwt from 'jsonwebtoken'


const isAuth = async (req,res,next) => {
    try {
        let token = null;

        if (req.headers.authorization) {
            const parts = req.headers.authorization.split(" ");
            token = parts.length === 2 && parts[0] === "Bearer" ? parts[1] : req.headers.authorization;
        }

        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }
        
        if(!token){
            return res.status(401).json({message:"user does not have token"})
        }
        const secret = process.env.JWT_SECRET || "fallback_super_secret_key_for_onecart_change_in_production";
        let verifyToken = jwt.verify(token, secret)

        if(!verifyToken || !verifyToken.userId){
            return res.status(401).json({message:"user does not have a valid token"})
        }
        req.userId = verifyToken.userId
        next()

    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({message:"Invalid or expired token"})
        }
        console.log("isAuth error", error.message)
        return res.status(500).json({message:`isAuth error ${error.message}`})
    }
}

export default isAuth