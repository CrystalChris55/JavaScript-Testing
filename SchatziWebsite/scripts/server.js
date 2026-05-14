const express = require("express");

const app = express();
const PORT = 3000;

app.get("/weather", async (req, res) => {
    const lat = req.query.lat;
    const lon = req.query.lon;

    if (!lat || !lon) {
        return res.status(400).json({ error: "Missing lat or lon" });
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Weather request failed" });
    }
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Weather API running on http://127.0.0.1:${PORT}`);
});