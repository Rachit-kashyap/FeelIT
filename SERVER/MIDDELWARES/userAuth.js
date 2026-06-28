const jwt = require("jsonwebtoken");
const User = require("../USER/userModel");

// Helper to parse cookies without cookie-parser middleware
const parseCookies = (cookieHeader = "") => {
  return cookieHeader.split(";").reduce((cookies, cookiePair) => {
    const [rawName, rawValue] = cookiePair.split("=");
    if (!rawName || !rawValue) return cookies;
    cookies[rawName.trim()] = decodeURIComponent(rawValue.trim());
    return cookies;
  }, {});
};

// Authentication middleware
const authenticate = async (req, res, next) => {
  try {
    let token = null;

    // Extract token from Authorization header or cookie
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    } else if (req.headers.cookie) {
      const cookies = parseCookies(req.headers.cookie);
      token = cookies.token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await User.findById(decoded._id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token"
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};






module.exports = authenticate;