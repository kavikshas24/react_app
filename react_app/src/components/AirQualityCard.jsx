export default function AirQualityCard({
  aqi,
  status,
}) {
  return (
    <div className="bg-slate-900 rounded-3xl p-5">
      <p className="text-gray-400">
        Air Quality Index
      </p>

      <h2 className="text-4xl font-bold mt-2">
        {aqi}
      </h2>

      <p className="text-green-400 mt-2">
        {status}
      </p>
    </div>
  );
}