const express = require("express");
const router = express.Router();

const authenticate = require("../MIDDELWARES/userAuth");
const {getProfile,updateProfile} = require("./userController")


// User Profile
router.get("/profile", getProfile);
router.put("/profile", updateProfile);






module.exports = router;