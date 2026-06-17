import Button from '@mui/material/Button';
import "./SearchBox.css";
import TextField from '@mui/material/TextField'; 
import {useState} from "react";


export default function SearchBox({updateInfo}){
    let [city,setCity]=useState("");
    let [error, setError] = useState(""); 
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "6d06f32508026ba30133a6e0db2eeaf5";

    let getWeatherInfo = async () => {
        try{
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse=await response.json();
        console.log(jsonResponse);
        if(!response.ok)
        {
            throw new Error("No such place exists!");
        }
        console.log(response.status);
        console.log(jsonResponse);

        let result={
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feelsLike,
            weather: jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;
    }catch(err)
    {
        throw err;
    }
    };



    let handleChange = (evt) =>{
        setCity(evt.target.value);
    };
    
    let handleSubmit = async (evt) => {
        try{

        evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        setError("");
        }catch(err){
            setError(err.message);
            
        }
    };

    return(
        <div className="SearchBox">
           
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
                <br/>
                <br/>
                <Button variant="contained"type="submit">Search</Button>
                {error && <p style={{color:"red"}}>{error}</p>}
            </form>
        </div>
    );
}