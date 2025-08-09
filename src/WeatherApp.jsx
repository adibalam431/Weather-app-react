import SearchBox from "./searchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {

    const [weatherInfo,setWeatherInfo] = useState({
        city:"",
        feelslike:0,
        temp:0,
        tempMin:0,
        tempMax:0,
        humidity:0,
        weather:""
    });

    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    }
    

  return (
    <div>
      <h2>Weather app by Adib</h2>
      <SearchBox updateInfo={updateInfo}/>
      <br />
      <InfoBox weatherInfo={weatherInfo}/>
    </div>
  );
}
