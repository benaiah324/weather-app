import { getdata } from './getdata.js';
import { getWeather } from './getWeather.js';
import { printData } from './printData.js';
import './style.css';

const content = document.createElement('div');
content.classList.add('content');
document.body.appendChild(content);

const header = document.createElement('h1');
header.textContent = 'The Weather Checker';
content.appendChild(header);

let location = 'Paris'; // Default location
try{
    let data = await getWeather(location);

    // Extract the needed data from the response
    const weatherData = await getdata(data.days[0]);
    printData(weatherData);

}catch(error){
    console.error('Error fetching weather data:', error);
};


