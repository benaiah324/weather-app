import { getWeather } from "./getWeather.js";

export function createLocationInputForm() {
    const formContent = document.createElement('div');
    formContent.classList.add('form-content');
    document.body.appendChild(formContent);

    //Creating the left cloud
    const leftCloud = document.createElement('div');
    leftCloud.classList.add('cloud', 'cloud-left');
    formContent.appendChild(leftCloud);

    // Creating the right cloud
    const rightCloud = document.createElement('div');
    rightCloud.classList.add('cloud', 'cloud-right');
    formContent.appendChild(rightCloud);

    // Creating the skylines
    const skyline = document.createElement('div');
    skyline.classList.add('city-skyline');
    formContent.appendChild(skyline);

    const appContainer = document.createElement('div');
    appContainer.classList.add('app-container');

    const skyline2 = document.createElement('div');
    skyline2.classList.add('city-skyline');
    appContainer.appendChild(skyline2);

    const rightCloud2 = document.createElement('div');
    rightCloud2.classList.add('cloud', 'cloud-right');
    appContainer.appendChild(rightCloud2);

    const leftCloud2 = document.createElement('div');
    leftCloud2.classList.add('cloud', 'cloud-left');
    appContainer.appendChild(leftCloud2);
    formContent.appendChild(appContainer);

    // Creating the header in the appContainer
    const header = document.createElement('header');
    header.classList.add('app-header');
    appContainer.appendChild(header);

    const headerText = document.createElement('h1');
    headerText.textContent = 'Sky Glance';
    header.appendChild(headerText);

    // Creating the main content
    const mainContent = document.createElement('main');
    mainContent.classList.add('weather-card');
    appContainer.appendChild(mainContent);

    const checkWeatherText = document.createElement('h2');
    checkWeatherText.textContent = 'Check Your Local Weather';
    mainContent.appendChild(checkWeatherText);

    //Creating the form
    const form = document.createElement('form');
    form.classList.add('weather-form');
    mainContent.appendChild(form);

    const inputGroup = document.createElement('div');
    inputGroup.classList.add('input-group');
    form.appendChild(inputGroup);

    const inputSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    inputSvg.classList.add('search-icon');
    inputSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    inputSvg.setAttribute('viewBox', '0 0 24 24');
    inputSvg.setAttribute('fill', 'none');
    inputSvg.setAttribute('stroke', 'currentColor');
    inputSvg.setAttribute('stroke-width', '2');
    inputSvg.setAttribute('stroke-linecap', 'round');
    inputSvg.setAttribute('stroke-linejoin', 'round');
    inputGroup.appendChild(inputSvg);

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '11');
    circle.setAttribute('cy', '11');
    circle.setAttribute('r', '8');
    inputSvg.appendChild(circle);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', '21');
    line.setAttribute('y1', '21');
    line.setAttribute('x2', '16.65');
    line.setAttribute('y2', '16.65');
    inputSvg.appendChild(line);

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Enter location';
    input.classList.add('search-input');
    inputGroup.appendChild(input);

    const button = document.createElement('button');
    button.type = 'submit';
    button.textContent = 'Check Weather ⛅';
    button.classList.add('submit-btn');
    form.appendChild(button);

    const quickLinks = document.createElement('div');
    quickLinks.classList.add('quick-links');
    mainContent.appendChild(quickLinks);

    const londonBtn = document.createElement('button');
    londonBtn.type = 'button';
    londonBtn.textContent = 'London, UK';
    londonBtn.classList.add('pill-btn');
    quickLinks.appendChild(londonBtn);

    const newYorkBtn = document.createElement('button');
    newYorkBtn.type = 'button';
    newYorkBtn.textContent = 'New York, NY';
    newYorkBtn.classList.add('pill-btn');
    quickLinks.appendChild(newYorkBtn);
    return { form, input };
}
