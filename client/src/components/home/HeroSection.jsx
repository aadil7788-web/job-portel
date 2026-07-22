const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Badge */}
        <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
          🚀 No.1 Job Search Platform
        </span>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-6 leading-tight">
          Find Your <span className="text-blue-600">Dream Job</span> <br />
          With Ease
        </h1>

        {/* Description */}
        <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
          Discover thousands of job opportunities from top companies.
          Apply with one click and start your career journey today.
        </p>

        {/* Search Bar */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="text"
            placeholder="Search jobs, skills, companies..."
            className="w-full sm:w-[450px] px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition duration-300">
            Search
          </button>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
            Browse Jobs
          </button>

          <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg transition">
            Post a Job
          </button>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;