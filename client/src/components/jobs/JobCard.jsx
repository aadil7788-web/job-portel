const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6">

      {/* Company Logo & Name */}
      <div className="flex items-center gap-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-14 h-14 rounded-lg object-cover border"
        />

        <div>
          <h3 className="font-semibold text-lg">{job.company}</h3>
          <p className="text-sm text-gray-500">{job.location}</p>
        </div>
      </div>

      {/* Job Title */}
      <h2 className="text-xl font-bold mt-6">
        {job.title}
      </h2>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          {job.type}
        </span>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          {job.salary}
        </span>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="flex-1 border border-none text-emerald-500 py-2 rounded-lg hover:bg-red-50 transition">
          View Details
        </button>

        <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-cyan-400 transition">
          Apply
        </button>
      </div>

    </div>
  );
};

export default JobCard;