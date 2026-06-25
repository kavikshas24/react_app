import {
  Line
} from "react-chartjs-2";

export default function TemperatureChart() {
  const data = {
    labels: [
      "6 AM",
      "9 AM",
      "12 PM",
      "3 PM",
      "6 PM"
    ],
    datasets: [
      {
        label: "Temperature",
        data: [20, 24, 28, 30, 25]
      }
    ]
  };

  return (
    <div className="bg-slate-900 p-6 rounded-3xl">
      <Line data={data} />
    </div>
  );
}