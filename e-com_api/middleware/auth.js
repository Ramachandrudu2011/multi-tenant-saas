const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    console.log("========== AUTH CHECK ==========");

    try {
        console.log("METHOD:", req.method);
        console.log("URL:", req.originalUrl);
        console.log("AUTHORIZATION:", req.headers.authorization);

        const authorization = req.headers.authorization;

        if (!authorization) {
            console.log("❌ AUTHORIZATION HEADER NOT FOUND");

            return res.status(401).json({
                success: false,
                message: "Authentication required",
            });
        }

        const parts = authorization.split(" ");

        if (parts.length !== 2 || parts[0] !== "Bearer") {
            console.log("❌ INVALID AUTHORIZATION FORMAT");

            return res.status(401).json({
                success: false,
                message: "Invalid authorization format",
            });
        }

        const token = parts[1];

        console.log(
            "TOKEN RECEIVED:",
            token.substring(0, 20) + "..."
        );

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("✅ TOKEN VERIFIED");
        console.log("USER ID:", decoded.id);
        console.log("ROLE:", decoded.role);
        console.log("TENANT ID:", decoded.tenant_id);

        req.user = decoded;

        next();

    } catch (error) {
        console.log("❌ JWT ERROR:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};

module.exports = auth;