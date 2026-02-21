const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact"); // Schema import

// 1️⃣ Add new contact
router.post("/", async (req, res) => {
    try {
        const newContact = new Contact(req.body);
        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2️⃣ Get all contacts
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3️⃣ Search contact by name
router.get("/search", async (req, res) => {
    try {
        const nameQuery = req.query.name;
        const contacts = await Contact.find({
            name: { $regex: nameQuery, $options: "i" } // partial & case-insensitive
        });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;