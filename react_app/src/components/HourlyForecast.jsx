export default function HourlyForecast({
  data,
}) {
  return (
    <div className="bg-slate-900 rounded-3xl p-6">
      <h2 className="text-xl font-bold mb-4">
        Hourly Forecast
      </h2>

      <div className="grid grid-cols-4 gap-4">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-slate-800 p-4 rounded-xl text-center"
          >
            <p>{item.time}</p>
            <h3 className="text-2xl font-bold mt-2">
              {item.temp}°
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}