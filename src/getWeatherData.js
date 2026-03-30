import { getWeather } from './getWeather.js';
import { printData } from './printData.js';

async function getWeatherData(address, data) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const date = new Date(data.datetime);

    const today = days[date.getDay()];
    const conditions = data.conditions;
    const description = data.description;
    const feelslike = data.feelslike;
    const humidity = data.humidity;
    const icon = data.icon;
    const pressure = data.pressure;
    const sunrise = data.sunrise;
    const sunset = data.sunset;
    const temp = data.temp;
    const tempmin = data.tempmin;
    const tempmax = data.tempmax;
    const visibility = data.visibility;
    const windspeed = data.windspeed;
    const uvindex = data.uvindex;

    return {
        address,
        date,
        today,
        conditions,
        description,
        feelslike,
        humidity,
        icon,
        pressure,
        sunrise,
        sunset,
        temp,
        tempmin,
        tempmax,
        visibility,
        uvindex,
        windspeed
    };
}

async function getHourlyData(params) {
    
}

async function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const location = `${lat},${lon}`;
            try {
                const data = await getWeather(location);
                const weatherData = await getWeatherData(data.address, data.days[0]);
                printData(weatherData);
            } catch (error) {
                console.error('Error fetching weather data:', error);
            }
        }, (error) => {
            console.error('Error getting location:', error);
        });
    } else {
        console.error('Geolocation is not supported by this browser.');
    }
}

export { getWeatherData, getLocationWeather };
