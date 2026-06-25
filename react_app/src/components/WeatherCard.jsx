export default function WeatherCard({
  title,
  value,
}) {
  return (
    <div className="bg-slate-900 rounded-3xl p-5">
      <p className="text-gray-400">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-3">
        {value}
      </h2>
    </div>
  );
}