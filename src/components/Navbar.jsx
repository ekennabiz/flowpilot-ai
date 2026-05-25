function Navbar() {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm mb-8 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-gray-500 mt-1">
          Welcome back, Randy
        </p>
      </div>

      <button className="bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-700 transition">
        Create Project
      </button>
    </div>
  );
}

export default Navbar;