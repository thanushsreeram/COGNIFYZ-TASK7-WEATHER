const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/weather", async (req, res) => {
  const { lat, lon } = req.query;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&timezone=Asia/Kolkata`;
    const response = await fetch(url);
    const data = await response.json();

    res.json({
      temperature: data.current.temperature_2m,
      wind: data.current.wind_speed_10m
    });
  } catch (error) {
    res.json({ error: "Weather API error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
