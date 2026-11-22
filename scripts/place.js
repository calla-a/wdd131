const currentYearElement = document.querySelector("#currentyear");
const lastModifiedElement = document.querySelector("#lastModified");

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

if (lastModifiedElement) {
    lastModifiedElement.textContent = `Last Modification: ${document.lastModified}`;
}

const temperature = 10;
const windSpeed = 5;
const windchillElement = document.querySelector("#windchill");

function calculateWindChill(temp, speed) {
    return (13.12 + 0.6215 * temp - 11.37 * Math.pow(speed, 0.16) + 0.3965 * temp * Math.pow(speed, 0.16)).toFixed(1);
}

if (windchillElement) {
    if (temperature <= 10 && windSpeed > 4.8) {
        windchillElement.textContent = `${calculateWindChill(temperature, windSpeed)} °C`;
    } else {
        windchillElement.textContent = "N/A"
    }
}