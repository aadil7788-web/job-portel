import { FiSearch } from "react-icons/fi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const searchHandler = () => {
  if (!query.trim()) return;

  navigate(`/browse?keyword=${query}`);
};
  const keywords = [
    "React",
    "Node.js",
    "MERN",
    "Frontend",
    "Backend",
    "Remote",
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 md:py-20">

      {/* Background Effects */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
      <div className="absolute top-20 -right-24 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-5 py-2 rounded-full text-sm font-semibold border border-blue-200">
          🚀 No.1 Job Portal for Freshers
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-7 leading-tight tracking-tight text-gray-900">
          Find Your{" "}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Dream Job
          </span>
          <br />
          With Ease
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-base sm:text-lg md:text-xl leading-relaxed">
          Discover thousands of job opportunities from top companies.
          Search, apply, and build your career with confidence.
        </p>

        {/* Search Bar */}
        <div className="mt-10 max-w-3xl mx-auto">

          <div className="flex flex-col sm:flex-row items-stretch bg-white rounded-2xl shadow-xl border border-gray-200 p-2 focus-within:ring-2 focus-within:ring-blue-400 transition">

            {/* Search Input */}
            <div className="flex items-center flex-1 px-4">
              <span className="text-gray-400 text-xl mr-3">
                🔍
              </span>

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jobs, skills or companies..."
                className="w-full py-4 outline-none text-gray-700 placeholder:text-gray-400"
              />
            </div>

            {/* Search Button */}
            <button
              onClick={searchHandler}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Search
            </button>

          </div>

          {/* Search Hint */}
          <p className="text-sm text-gray-500 mt-3">
            Try searching for{" "}
            <span className="text-blue-600 font-medium">
              React, Node.js, MERN, Frontend
            </span>
          </p>
        </div>

        {/* Trending Skills */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">

          <span className="text-sm font-medium text-gray-500 py-2">
            Trending:
          </span>

          {keywords.map((item) => (
            <button
              key={item}
              onClick={() => setQuery(item)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:border-blue-500 hover:bg-blue-500 hover:text-white hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
            >
              {item}
            </button>
          ))}

        </div>

        {/* Small Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-12 text-center">

          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              10K+
            </h3>
            <p className="text-sm text-gray-500">
              Active Jobs
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              2K+
            </h3>
            <p className="text-sm text-gray-500">
              Companies
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              50K+
            </h3>
            <p className="text-sm text-gray-500">
              Job Seekers
            </p>
          </div>

        </div>

      </div>
    </section>
  );

};

export default HeroSection;