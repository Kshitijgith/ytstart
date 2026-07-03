const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

// Enable CORS
app.use(cors());

// Home route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Route that makes the request from Render to YouTube
app.get("/youtube", async (req, res) => {
  try {
    const response = await axios.get("https://www.youtube.com");

    res.json({
      success: true,
      status: response.status,
      message: "Render server successfully contacted YouTube."
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
