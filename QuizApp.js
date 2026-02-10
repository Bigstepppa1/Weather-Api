const form = document.querySelector(".form");
const input_city = document.querySelector("#input_city");
const btn = document.querySelector("#btn");
const weather_info = document.querySelector(".weather_info");
const country = document.querySelector("#country");
const localtime = document.querySelector("#localtime");
const name = document.querySelector("#name");
const temperature = document.querySelector("#temperature");
const text = document.querySelector("#text");
const display = document.querySelector("#display");


const apiKey = '86c1fe7093db4845959110339251612';


form.addEventListener('submit' ,(e)=>{
    e.preventDefault();
    getWeather();

})

async function getWeather(){
    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${input_city.value}`;
        const weatherData = await fetch(url);
        const dataRecieved = await weatherData.json();
        addToDom(dataRecieved);
    }

    catch (error) {
        display.textContent = `Error has occured: ${error}`;
    }
}

function addToDom(dataRecieved) {
    country.textContent = `Country ${dataRecieved.location.country}`;
    localtime.textContent = `Local time is: ${dataRecieved.location.localtime}`;
    name.textContent = `Name: ${dataRecieved.location.name}`;
    temperature.textContent = `Temperature: ${dataRecieved.current.temp_c}`;
    text.textContent = `${dataRecieved.current.condition.text}`;
    icon(dataRecieved.current.condition.icon);
    display.textContent = '';
}

function icon(iconUrl){
    const gif = document.createElement('img');
    gif.src = "https:" + iconUrl; 
    weather_info.appendChild(gif);
}

