import Header from "./components/Header";
import WeatherOverview from "./components/WeatherOverview";
import WeatherCard from "./components/WeatherCard";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import AirQualityCard from "./components/AirQualityCard";

function App() {
  const hourlyData = [
    { time: "09:00", temp: 22 },
    { time: "12:00", temp: 26 },
    { time: "15:00", temp: 29 },
    { time: "18:00", temp: 25 },
  ];

  const weeklyData = [
    { day: "Mon", temp: 28 },
    { day: "Tue", temp: 24 },
    { day: "Wed", temp: 30 },
    { day: "Thu", temp: 27 },
    { day: "Fri", temp: 29 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <Header />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mt-5">
        <div className="lg:col-span-2">
          <WeatherOverview
            city="New York"
            date="Tuesday, June 25"
            temperature={24}
            condition="Partly Cloudy"
          />
        </div>

        <WeatherCard title="Humidity" value="78%" />
        <WeatherCard title="Wind Speed" value="12 km/h" />

        <WeatherCard title="Pressure" value="1012 hPa" />
        <WeatherCard title="Visibility" value="10 km" />

        <WeatherCard title="UV Index" value="6.5" />
        <AirQualityCard aqi="42" status="Good" />

        <div className="lg:col-span-2">
          <HourlyForecast data={hourlyData} />
        </div>

        <div className="lg:col-span-2">
          <WeeklyForecast data={weeklyData} />
        </div>
      </div>
    </div>
  );
}

export default App;