 const mongoose = require("mongoose");
const registeredUsers = new mongoose.Schema({
    firstname : String,
    lastname : String,
    email : String,
    password : String 
    },
    { collection: "registers" }
)

module.exports = mongoose.model("register",registeredUsers);
