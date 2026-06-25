import { Sun } from "lucide-react";

export default function WeatherOverview({
  city,
  date,
  temperature,
  condition,
}) {
  return (
    <div className="bg-slate-900 rounded-3xl p-6">
      <p className="text-gray-400">{date}</p>

      <h2 className="text-3xl font-bold mt-2">
        {city}
      </h2>

      <div className="flex justify-between items-center mt-6">
        <div>
          <h1 className="text-7xl font-bold">
            {temperature}°
          </h1>

          <p className="text-xl text-gray-400 mt-2">
            {condition}
          </p>
        </div>

        <Sun size={90} />
      </div>
    </div>
  );
}