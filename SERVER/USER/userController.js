const User = require("./userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
//AUTHENTICATION ROUTES

// REGISTER FUNCTION

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter all fields",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      verificationToken: crypto.randomBytes(32).toString("hex"),
      verificationTokenExpire: Date.now() + 24 * 60 * 60 * 1000,
    });

    const verificationLink = `http://localhost:${process.env.PORT}/api/${process.env.APP_VERSION}/user/auth/verify/${newUser.verificationToken}`;

    console.log("VERIFICATION LINK:", verificationLink);

    return res.status(201).json({
      success: true,
      message: "User registered successfully. Check email for verification link.",
      verificationLink,
      data: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// LOGIN FUNCTION
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Input Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        // Check if User Exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Check if account is verified
        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email first"
            });
        }

        // Compare Password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: process.env.AUTH_COOKIE_EXPIRE_TIME });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
            maxAge: 10 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
            }
        });
    } catch (error) {
        console.error("Login error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// VERIFY EMAIL FUNCTION
const verify = async (req, res) => {
    try {
        const { token } = req.params;

        // Find user with verification token
        const user = await User.findOne({
            verificationToken: token,
            verificationTokenExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired verification link"
            });
        }

        // Mark user as active and clear token
        user.isActive = true;
        user.verificationToken = null;
        user.verificationTokenExpire = null;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Email verified successfully. You can now login."
        });
    } catch (error) {
        console.error("Verification error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// GENERATE NEW VERIFICATION LINK
const generateNewVerificationLink = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Please provide email address"
            });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.isActive) {
            return res.status(400).json({
                success: false,
                message: "User is already verified"
            });
        }

        // Generate new verification token
        user.verificationToken = crypto.randomBytes(32).toString("hex");
        user.verificationTokenExpire = Date.now() + 24 * 60 * 60 * 1000;
        await user.save();

        // Log verification link for testing
        console.log(`\n📧 NEW VERIFICATION LINK:\nhttp://localhost:${process.env.PORT}/api/${process.env.APP_VERSION}/user/auth/verify/${user.verificationToken}\n`);

        res.status(200).json({
            success: true,
            message: "New verification link sent to your email"
        });
    } catch (error) {
        console.error("Generate link error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}



const logout = async (req, res) => {
    try {
        res.cookie("token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "Strict",
            expires: new Date(0)
        });

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });

    } catch (error) {
        console.error("logout error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    return res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error("Get profile error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, password, profileImage } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const updatedData = {};
    if (name) updatedData.name = name;
    if (profileImage) updatedData.profileImage = profileImage;

   

    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters"
        });
      }
      updatedData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updatedData, {
      new: true,
      runValidators: true
    }).select("-password");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser
    });
  } catch (error) {
    console.error("Update profile error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};



module.exports = { register, login, verify, generateNewVerificationLink, logout ,  getProfile,
  updateProfile}