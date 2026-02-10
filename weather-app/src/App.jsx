import React, { useState } from "react";
import "./app.css"
import Card from "./assets/components/Card";
const App = () => {
  const [error, seterror] = useState()
  const [lat, setlat] = useState();
  const [lon, setlon] = useState();
  const [inputCity, setinputCity] = useState()
  const [city, setcity] = useState();
  const [temp, settemp] = useState()
  const [conditions, setconditions] = useState()
  const [humidity, sethumidity] = useState()
  const [wind, setwind] = useState()
  const [feels_like, setfeels_like] = useState()
  const  getLatLon=async(cityName)=>{
    const res=await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&appid=6373f727cd3140462215e947b2e2d58c`)
    const ldata=await res.json();
    if(ldata.length===0){
      seterror("City dont exist");
      return null;
    }
    seterror("");
    return {
    lat: ldata[0].lat,
    lon: ldata[0].lon
  };
  }
  const getData=async(latitude,longitude)=>{
    const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=6373f727cd3140462215e947b2e2d58c&units=metric`)
    const apidata= await response.json();
    settemp(apidata.main.temp)
    setconditions(apidata.weather[0].main)
    sethumidity(apidata.main.humidity);
    setwind(apidata.wind.speed);
    setfeels_like(apidata.main.feels_like);
  }
  const handleClick=async()=>{
    setcity(inputCity);
    const coords=await getLatLon(inputCity);
    if(!coords) {
      setcity("")
      return;
    }
    await getData(coords.lat,coords.lon);
  }
  return (
    <div>
      <h1 className="heading">Weather Application</h1>
      <div className="input">
        <input type="text" placeholder="Enter City Name...." value={inputCity} onChange={
          function(event){
            setinputCity(event.target.value);
          }
        } />
        <button onClick={handleClick}>Search</button>
      </div>
      <Card error={error} city={city} temp={temp} conditions={conditions} humidity={humidity} wind={wind} feels_like={feels_like}/>
    </div>
  );
};

export default App;
