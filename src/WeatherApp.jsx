import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from "react";
import './WeatherApp.css'

export default function WeatherApp(){
    const [city,setCity]=useState("");
    const [result,setResult]=useState({
            temp:"29.96",
            tempMin:"29.96",
            tempMax:"29.96",
            humidity:"46",
            feelsLike:"30.4",
            weather:"Clear",
            city:"Mumbai"
    });

    function showResult(result){
        setResult({...result});
    }
    
    return(
        <div className='WeatherApp'>
            <SearchBox showResult={showResult}/>
            <InfoBox result={result}/>
        </div>
    )
}