const mongoose = require("mongoose")

const details = new mongoose.Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String },
    role: { type: String, },
    address: { type: String }

})

module.exports = mongoose.model("User", details)