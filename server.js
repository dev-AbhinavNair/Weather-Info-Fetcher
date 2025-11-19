const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
require("dotenv").config();
const PORT = 4000;
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());//parse json body(use/put/post)
app.get("/weather", async (req, res)=>{//eg:http://localhost:4000/weather?city=Kochi
    const city = req.query.city;
    if(!city)
    {
       return res.status(400).json({error:"City is Required"});
    }
    
    const API_KEY = process.env.OPENWEATHER_API_KEY;

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response = await axios.get(url);
        const data = response.data;

        res.json({//respone >json format
            name:data.name,
            temp: data.main.temp,
            humidity: data.main.humidity,
            wind: data.wind.speed,
           
        })
    }
    catch(err){
        res.status(500).json({ error: "Weather data not found" });
    }
    
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
})
