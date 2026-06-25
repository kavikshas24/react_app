export default function Header() {
  return (
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold">
        Weather Dashboard
      </h1>

      <input
        type="text"
        placeholder="Search City..."
        className="bg-slate-800 px-4 py-2 rounded-xl outline-none"
      />
    </div>
  );
}