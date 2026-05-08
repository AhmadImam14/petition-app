require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// CONNECT TO MONGODB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// SCHEMA
const signatureSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true
  }
});

const Signature = mongoose.model("Signature", signatureSchema);

// GET COUNT
app.get("/count", async (req, res) => {
  const count = await Signature.countDocuments();
  res.json({ count });
});

// SIGN PETITION
app.post("/sign", async (req, res) => {

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Missing fields"
    });
  }

  try {

    const newSign = new Signature({
      name,
      email
    });

    await newSign.save();

    res.json({
      message: "Signed successfully"
    });

  } catch (err) {

    if (err.code === 11000) {
      return res.status(400).json({
        error: "You already signed!"
      });
    }

    res.status(500).json({
      error: "Server error"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);