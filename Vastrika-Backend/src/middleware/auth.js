const jwt = require("jsonwebtoken");

exports.authenticate = (req, res, next) => {
  try {
    let token = req.header("Authorization") || req.header("authorization");
    if (token) token = token.replace("Bearer ", "");

    if (!token && req.cookies) token = req.cookies.auth_token;

    if (!token) {
      return res
        .status(401)
        .json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded.user;
    next();
  } catch (error) {
    if (error.name !== "TokenExpiredError" && error.name !== "JsonWebTokenError") {
      console.error("Auth error:", error.message);
    }
    res.status(401).json({ message: "Token is not valid" });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role: ${roles.join(" or ")}`,
      });
    }

    next();
  };
};

exports.requireRole = (role) => {
  return [exports.authenticate, exports.authorize(role)];
};

exports.isAdmin = [exports.authenticate, exports.authorize("admin")];

exports.isAuthenticated = exports.authenticate;