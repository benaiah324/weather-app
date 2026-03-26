import './style.css';

const content = document.createElement('div');
content.classList.add('content');
document.body.appendChild(content);

const header = document.createElement('h1');
header.textContent = 'The Weather Checker';
content.appendChild(header);