import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import RainyIcon from '@mui/icons-material/Thunderstorm';
import ColdIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import {weatherUrl} from './url'

export default function InfoBox({result}){
    return(
        <div className='infoBox'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={result.humidity>70?weatherUrl.rainyImg_url:result.temp>15?weatherUrl.hotImg_url:weatherUrl.coldImg_url}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {result.city.toUpperCase()} {result.humidity>70?<RainyIcon/>:result.temp>15?<SunnyIcon/>:<ColdIcon/>}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>Temperture={result.temp}&deg;C</p>
                        <p>Humidity={result.humidity}</p>
                        <p>Temp Min={result.tempMin}&deg;C</p>
                        <p>Temp Max={result.tempMax}&deg;C</p>
                        <p>The weather describe as {result.weather} & Weather Feels Like {result.feelsLike}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}