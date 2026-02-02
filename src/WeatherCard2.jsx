function WeatherCard2({data}) {
  return (

    <div className="text-yellow-400 m-2">
          <h1>City: {data.name}, {data.sys?.country}</h1>
          <h2>Temperature: { data.main?.temp} °C </h2>
          <h2>Humidity: { data.main?.humidity} % </h2>
      </div>

  )
}

export default WeatherCard2;