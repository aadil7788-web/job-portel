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
    <section className="bg-gradient-to-br from-blue-50 to-red-50 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Badge */}
        <span className="inline-block bg-red-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium">
           No.1 Job Portal for Freshers
        </span>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
          Find Your <span className="text-blue-500">Dream Job</span>
          <br />
          With Ease
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-lg">
          Discover thousands of job opportunities from top companies.
          Search, apply, and build your career with confidence.
        </p>

        {/* Search Bar */}
        <div className="mt-10 max-w-2xl mx-auto flex flex-col sm:flex-row bg-white rounded-xl shadow-lg overflow-hidden">

          <input
            type="text"
             value={query}
             onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, companies..."
            className="flex-1 px-5 py-4 outline-none"
          />

          <button onClick={searchHandler}  className="bg-red-500 hover:bg-cyan-600 text-white px-8 py-4 flex items-center justify-center gap-2 transition">
            
            
            Search
          </button>

        </div>

        {/* Trending Skills */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {keywords.map((item) => (
            <button
              key={item}
              className="px-4 py-2 bg-white border rounded-full hover:bg-cyan-500 hover:text-white transition"
            >
              {item}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HeroSection;