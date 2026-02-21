const mongoose = require("mongoose");

// Contact ka structure
const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
}, { timestamps: true });

// Model export kar rahe hain
module.exports = mongoose.model("Contact", contactSchema);