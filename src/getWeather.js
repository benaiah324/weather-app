import { printData } from "./printData.js";

const apiKey = 'QY2NGLYYTAYKTP8HJZV8NUFGS';
const baseurl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

async function getWeather(location) {
  const url = `${baseurl}${location.trim()}?key=${apiKey}&unitGroup=metric&contentType=json`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data)
    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
  }
}

export { getWeather };
