
const jwt = require("jsonwebtoken");

// Verify JWT token
const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. Please login."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        console.log("JWT USER:", {
            id: decoded.id,
            role: decoded.role
        });

        next();

    } catch (error) {
        console.log("JWT ERROR:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Admin-only access
const adminOnly = (req, res, next) => {

    console.log("ADMIN ROLE:", req.user?.role);

    if (req.user && req.user.role === "admin") {
        return next();
    }

    return res.status(403).json({
        message: "Admin access required"
    });
};

module.exports = {
    protect,
    adminOnly
};
