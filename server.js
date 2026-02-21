const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");          // <-- add this
const contactRoutes = require("./routes/contactRoutes");

const app = express();

app.use(express.json());
app.use(cors());                       // <-- add this

// Routes
app.use("/api/contacts", contactRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/contactDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});