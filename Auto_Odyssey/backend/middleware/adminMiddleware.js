// This middleware expects authMiddleware to have already run (so req.user exists).
// It simply checks req.user.role and blocks non-admins.

const adminMiddleware = (req, res, next) => {
    try {

        // Case 1: No user attached to req (authMiddleware not run or failed).
        if (!req.user) {
            return res.status(401).json({ message: "User not authenticated! \n Authorization denied!!"});
        }

        // Case 2: User is not an admin.
        if (req.user.role !== "admin") {
            return res.status(403).json({ message: "Access denied! Admins only."});
        }

        // Case 3: User is an admin.
        if (req.user.role === "admin") {
            next();
        }
    } catch (error) {
        console.error("Error in adminMiddleware:", error);
        res.status(500).json({ message: "Server error in adminMiddleware" });
    }

};

export default adminMiddleware;