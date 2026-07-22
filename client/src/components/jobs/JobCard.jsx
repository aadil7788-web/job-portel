const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <div className="flex items-center gap-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-14 h-14 rounded-full"
        />

        <div>
          <h3 className="text-xl font-semibold">{job.title}</h3>
          <p className="text-gray-500">{job.company}</p>
        </div>
      </div>

      <div className="mt-5 space-y-2 text-gray-600">
        <p>📍 {job.location}</p>
        <p>💼 {job.type}</p>
        <p>💰 {job.salary}</p>
      </div>

      <button className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
        Apply Now
      </button>
    </div>
  );
};

export default JobCard;