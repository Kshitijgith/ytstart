const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/youtube", async (req, res) => {
  try {
    const response = await axios.get("https://www.youtube.com");
    res.json({
      status: response.status,
      message: "Render server contacted YouTube successfully."
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on ${PORT}`));
