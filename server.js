const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;
const NASA_API_KEY = "DEMO_KEY";

app.get("/asteroids", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.nasa.gov/neo/rest/v1/feed?api_key=${NASA_API_KEY}`
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "NASA API error" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
