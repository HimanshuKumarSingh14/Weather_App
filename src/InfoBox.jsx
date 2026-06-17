import Card from '@mui/material/Card';
import "./InfoBox.css";
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import Typography from '@mui/material/Typography';
export default function InfoBox({ info })
{
    const INIT_URL="https://images.unsplash.com/photo-1641970304222-b2b332808a4b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    

    const HOT_URL = "https://plus.unsplash.com/premium_photo-1689298478069-cc04a1763866?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const COLD_URL ="https://media.istockphoto.com/id/1094915042/photo/cold-day-on-the-snow.jpg?s=2048x2048&w=is&k=20&c=rTg4VXeDWq8TaOSFAmPQmJFSp8-ISgeTf2f_9ytgHZE=";
    const RAIN_URL ="https://media.istockphoto.com/id/1322717990/photo/thick-dark-black-heavy-storm-clouds-covered-summer-sunset-sky-horizon-gale-speed-wind-blowing.webp?a=1&b=1&s=612x612&w=0&k=20&c=W2-dXNrzqf1Lgo-xL5UYWsvM3q9EzqqpOCWhgC_cklk=";
  
    return (
        <div className="InfoBox">
      
        <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
            info.humidity >80
            ? <ThunderstormIcon/>
            :info.temp>15
            ? <SunnyIcon/>
            :<AcUnitIcon/>
          }
        </Typography>
        <Typography component="div" variant="body2" sx={{ color: 'text.secondary' }}>
            <div>Temperature={info.temp}&deg;C</div>
            <div>Humidity={info.humidity} </div>
            <div>Min Temp={info.tempMin}&deg;C </div>
            <div>Max Temp={info.tempMax}&deg;C </div>
            <div>The weather can be described as {info.weather} and feels like={info.feelslike}&deg;C </div>
        </Typography>
      </CardContent>
 
    </Card>
    </div>
        </div>
    );
}