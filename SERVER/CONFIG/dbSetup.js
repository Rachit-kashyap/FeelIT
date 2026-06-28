const mongoose = require("mongoose");

const dbSetup = async () => {
    try {
        await mongoose.connect(process.env.DATABSEURL);
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("Database connection failed:", err);
        process.exit(1);
    }
};

module.exports = dbSetup;