// Verifies the Authorization: Bearer <token> header, verifies the JWT,
// loads the user from DB (without password) and attaches it to req.user.

// We use ES module imports because my project is set to "type": "module".
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
    try {
        
        // 1. Read the Authorization header and extract the token.
        // 1.1 Reading the Authorization header.
        const authHeader = req.headers.authorization || req.headers.Authorization; // Good redundancy checking both upper and lower case.
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Invalid token format or missing token! \n Authorization denied!!"});
        }
        
        // 1.2 Extracting the token from the header.
        const token = authHeader.split(" ")[1]; // "Bearer <token>"
        if (!token) return res.status(401).json({ message: "Invalid token format or missing token! \n Authorization denied!!"});

        // 2. Verify the token.
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
            // decoded will contain the payload we signed the token with (userId).
        } catch (error) {
            return res.status(401).json({ message: "Token verification failed! Token may be expired or invalid. \n Authorization denied!!"});
        }
        
        // 3. Load the user from the DB (without password) and attach to req.user.
        const user = await User.findById(decoded.id).select("-password");
        if (!user) return res.status(401).json({ message: "User not found! \n Authorization denied!!"});
        
        // 4. Attatch the user to the request object.
        req.user = user;
        
        // 5. Call the next middleware or route handler.
        next();
    } catch (error) {
        console.error("Error in authMiddleware:", error);
        res.status(500).json({ message: "Server error in authMiddleware" });
    }

};

export default authMiddleware;