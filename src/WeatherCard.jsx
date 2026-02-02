import axios from "axios"
import { useRef, useState } from "react";
import WeatherCard2 from "./WeatherCard2";

function WeatherCard() {

  const [data, setdata] = useState(null);
  const [error, setError] = useState("")

  const inputs = useRef()

  async function weathercall() {
    const city = inputs.current.value;
    if(!city) return alert("Field cannot be Empty!");

    let API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0d7c564ea3b6eb2500a6ac736924fd9e&units=metric`;

    try {
      const response = await axios.get(API);
      console.log(response.data)
      setdata(response.data);
      setError("") // clear old error
    } catch (err) {
      setdata(null);
      setError("No city Found ⚔️")
    }
   
  }
  
  // weathercall();

  return (
    <div className=" w-80 m-3 bg-violet-950 flex flex-col justify-around p-4 rounded">
      <div className="flex gap-2">
          <input
          onKeyDown={add}
          ref = {inputs}
          type="text" 
          className="bg-gray-400 p-1.5 rounded outline-0" placeholder="enter city name..."/>
          <button
          onClick={weathercall}
          className=" bg-amber-600 p-2 rounded border-none text-sm cursor-pointer hover:bg-violet-950 hover:text-white  hover:outline-1 oultline-white active:scale-90 transition duration-300 ease-in-out"
          >Search</button>
      </div>

      {error && <p className=" text-red-500 mt-2"> {error} </p>}

      {data && (
        <WeatherCard2 data={data}/>
      )}
    </div>
  )

  function add(){
    if(event.key == "Enter") weathercall() }
}



export default WeatherCard;


