import {Router} from "express";
import axios from "axios";
import {getCityTemprature} from "./weather";
import {db} from "./db";
const api_key = 'd4164da9675b9b137c49ac466eaa00e3';
const threshold = 33;

type weather = {
    city: string;
    temp: number;
}

const router = Router();

router.post('/analytics/cities', async function(req, res) {
    const {cities} = req.body;
    console.log(cities);

    const result: weather[] = [];

    for (const city of cities) {
        const data: any = await getCityTemprature(city);
        // first weatherData table already be created indside mysql before hitting this route
        await db.execute(`insert into weatherData (city, temp) values (?, ?)`, [data.city, data.temp]);
        console.log('data is', data);
        result.push(data);
    }

    const temps = result.map(r => r.temp);

    const avg = temps.reduce((a, b) => a + b, 0) / temps.length;

    const highest = result.reduce((a, b) => a.temp > b.temp ? a : b);
    const lowest = result.reduce((a, b) => a.temp < b.temp ? a : b);

    const hotCities = result.filter(r => r.temp > threshold).map(r => r.city);

    res.json({
        "averageTemperature": avg,
        "highestTemperature": highest,
        "lowestTemperature": lowest,
        "hotCities": hotCities,
    })
})

router.get('/analytics/city/:name', async (req, res) => {
    const city = req.params.name;

    const currentTemp: any = await getCityTemprature(city);

    const forecast = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${api_key}&units=metric`
    );

    console.log('forecast', forecast.data);
    const temps = forecast.data.list.map((f: any) => f.main.temp);

    const min = Math.min(...temps);
    const max = Math.max(...temps);

    const warning = currentTemp.temp > threshold ? "Heat warning" : null;
    res.json({
        city,
        currentTemp: currentTemp.temp,
        minTemprature: min,
        maxTemprature: max,
        warning,
    })
})

router.get('/analytics/logs', async (req, res) => {

    const [rows] = await db.execute('select * from weatherData');
    res.json({
        rows,
    })
})

router.get('/analytics/logs/:city', async (req, res) => {
    const city = req.params.city;
    const [rows] = await db.execute(`select * from weatherData where city = ?`, [city]);
    res.json({
        rows,
    })
})

export default router;