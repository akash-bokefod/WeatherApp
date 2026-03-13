import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
import { useState } from 'react';

export default function SearchBox({showResult}){
    const [city,setCity]=useState("");
    const [error,setError]=useState(false);

    const API_KEY="735f788015bc8979cbf95e93f9e0737c"
    const API_URL=`https://api.openweathermap.org/data/2.5/weather`

    function handleChange(e){
        setCity(e.target.value)
    }

    async function handleSubmit(e){
        try{
            e.preventDefault();
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            
            let newResult={
                temp:jsonResponse.main.temp,
                tempMin:jsonResponse.main.temp_min,
                tempMax:jsonResponse.main.temp_max,
                humidity:jsonResponse.main.humidity,
                feelsLike:jsonResponse.main.feels_like,
                weather:jsonResponse.weather[0].description,
                city:city
            };
            showResult(newResult);
            setCity("");
            setError(false);
            }
        catch{
            setError(true);
        }
    }

    
    return(
        <div className='searchBox'>
            <h3>Search for the Weather</h3>
            <form onSubmit={handleSubmit}>
                <TextField
                    id="outlined-basic"
                    label="City Name" 
                    variant="outlined" 
                    value={city}
                    onChange={handleChange}
                /> 
                <br />
                <Button variant="contained" className='searchBtn'type='submit'>SEARCH</Button>
            </form>
            {error && <p style={{color:"red"}}>not found result</p>}
        </div>
    )
}