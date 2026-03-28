export async function getdata(data) {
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

    return {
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
        windspeed
    };
}
