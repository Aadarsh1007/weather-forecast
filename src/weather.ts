import axios from "axios";
const api_key = 'd4164da9675b9b137c49ac466eaa00e3';

export const getCityTemprature = async(city: string) => {
    try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?appid=${api_key}&q=${city}&units=metric`
        );
    // console.log('res1111111', res);
    return{
        city,
        temp: res.data.main.temp,
    }
    } catch (error) {
       console.log(error);
    }
}