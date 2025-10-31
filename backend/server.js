const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/userDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB error:", err));

const User = mongoose.model("User", new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  password: String,
}));

app.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(200).json({ message: "🎉 Registration successful!" });
  } catch (error) {
    res.status(500).json({ message: "❌ Error registering user", error });
  }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
