const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

        <h1 className="text-2xl font-bold">
          Job<span className="text-emerald-500-">Portal</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-6 font-medium">
          <a href="/" className="hover:text-red-500 transition">
            Home
          </a>
          <a href="/jobs" className="hover:text-red-500 transition">
            Jobs
          </a>
          <a href="/browse" className="hover:text-red-500 transition">
            Browse
          </a>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="border px-4 py-2 rounded-lg hover:bg-gray-100 transition">
            Login
          </button>

          <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
            Signup
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;