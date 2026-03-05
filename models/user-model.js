
// UserModel
// full name = String
// emial = String
// password = String
// cart = array 
// isadmin = Boolean
// orders = array
// contact = number 
// picture = db

const mongoose = require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/scatch")

const userSchema = mongoose.Schema({
    fullname: String,
    email: String,
    password: String,
    cart: {
        type: Array,
        default: [],
    },
    isadmin: Boolean,
    order:{
        type: Array,
        default: [],
    },
    contact: Number,
    picture: String,
})

module.exports = mongoose.model("user", userSchema)