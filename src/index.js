import { createLocationInputForm } from './createLocationInputForm.js';
import { getWeatherData, getLocationWeather } from './getWeatherData.js';
import { getWeather } from './getWeather.js';
import { printData } from './printData.js';
import './style.css';

let location = 'Paris'; // Default location

getLocationWeather();

// Create the form content container
const { form, input } = createLocationInputForm();
// Add event listener to the form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let location = input.value;
    try {
        const data = await getWeather(location);
        const weatherData = await getWeatherData(data.address, data.days[0]);
        printData(weatherData);
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
});






// try{
//     let data = await getWeather(location);
//     // Extract the needed data from the response
//     const weatherData = await getdata(data.address, data.days[0]);
//     printData(weatherData);

// }catch(error){
//     console.error('Error fetching weather data:', error);
// };


