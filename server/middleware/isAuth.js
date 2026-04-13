import jwt from 'jsonwebtoken';

const isAuth = async (req, res, next) => {  
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });                
        } 
        const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!verifiedToken) {
            return res.status(401).json({ message: "Unauthorized:  User does not have a valid token" });
        }
        req.userId = verifiedToken.userId;
        next();
    } catch (error) {
        console.error("Error in isAuth middleware:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export default isAuth;