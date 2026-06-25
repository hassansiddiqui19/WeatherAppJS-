
const apiKey="90d2dabbb3400d2fef3bf8c475e9fa4f";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
    const searchBox=document.querySelector(".search input");
    const searchBtn=document.querySelector(".search button");
    const weatherIcon=document.querySelector(".weatherIcon");
  const error = document.querySelector(".error");
    async function checkWeather(city) {


        
        const Responce= await fetch(apiUrl+city+`&appid=${apiKey}`);

if(Responce.status==404){
    document.querySelector(".weather").style.display="none";
error.style.display="block";
return;
}
else{

        var data = await Responce.json();
        if (data.sys.country === "IL") {

    error.style.display = "block";
    error.style.color = "red";
    error.style.fontWeight = "700";
error.style.fontSize = "50px";
    error.innerHTML = "DESTROYED!";
            document.querySelector(".weather").style.display="none";
    return;

} else {
    error.style.display = "none"; // hide if not IL
}
console.log(data);
document.querySelector(".city").innerHTML=data.name;
document.querySelector(".temp").innerHTML=data.main.temp+"°c";
document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
document.querySelector(".wind").innerHTML=data.wind.speed+"Km/h";
if (data.weather [0].main=="Clouds"){
weatherIcon.src="images/clouds.png";
}
else if (data.weather [0].main=="Clear"){
weatherIcon.src="images/clear.png";
}
else if (data.weather [0].main=="Drizzle"){
weatherIcon.src="images/drizzle.png";
}
else if (data.weather [0].main=="Mist"){
weatherIcon.src="images/mist.png";
}

else if (data.weather [0].main=="Rain"){
weatherIcon.src="images/rain.png";
}
else if (data.weather [0].main=="Snow"){
weatherIcon.src="images/snow.png";
}
else if (data.weather [0].main=="Wind"){
weatherIcon.src="images/wind.png";
}

document.querySelector(".weather").style.display="block";
}   
}
    document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const city = searchBox.value.trim();
    if (city === "") {
        alert("Please enter a city name.");
        return;
    }
    checkWeather(city);
});
    
    // checkWeather("lahore");