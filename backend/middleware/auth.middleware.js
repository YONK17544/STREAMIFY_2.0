//PROTECTED ROUTE
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protectRoute = async (req, res, next) => {
    try{

        //Get JWT from the request cookie
        const token = req.cookies?.jwt
        //Check if token exists
        if (!token){
            return res.status(401).json({ message: "Unauthorized access. No token provided." });
        }
        //Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //Find the user by ID from the token payload
        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return res.status(401).json({ message: "Unauthorized access. User not found." });
        }
        //Attach user to req.user
        req.user = user;
        //Call next()
        next();
    }catch (error) {
        
    if (
        error.name === "JsonWebTokenError" ||
        error.name === "TokenExpiredError"
    ) {
        return res.status(401).json({
            message: "Unauthorized access. Invalid or expired token."
        });
    }

    console.error("Authentication middleware error:", error);

    return res.status(500).json({
        message: "Internal server error."
    });
}
}

