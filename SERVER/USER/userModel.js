const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
 
  isActive: {
    type: Boolean,
    default: false
  },
  verificationToken: {
    type: String,
    default: null
  },
  verificationTokenExpire: {
    type: Date,
    default: null
  },

  profileImage: {
    type: String,
    default: "https://tse3.mm.bing.net/th/id/OIP.eBebntj6QTyof_40sa_RXAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
 
    
  
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;