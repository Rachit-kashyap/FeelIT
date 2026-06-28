const express = require("express");
const {
  register,
  login,
  verify,
  generateNewVerificationLink,
  logout
} = require("./userController");

const router = express.Router();

// AUTHENTICATION ROUTES
router.post("/register", register);
router.post("/login", login);
router.get("/verify/:token", verify);
router.post("/newlink", generateNewVerificationLink);
router.get("/logout", logout);



module.exports = router;
