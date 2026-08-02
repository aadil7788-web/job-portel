import { FaMapMarkerAlt, FaMoneyBillWave, FaBriefcase,} from "react-icons/fa";
import { BsClockHistory } from "react-icons/bs";
import { useNavigate } from "react-router-dom";


const JobCard = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6">

      {/* Company Logo & Name */}
      <div className="flex items-center gap-4">
       
       {
        job.company?.logo ? (
        <img
          src={job.company?.logo || "https://placehold.co/100x100?text=Logo"}
          alt={job.company?.name}
          className="w-14 h-14 rounded-lg object-cover border"
        />
        ):(
          <div className="w-14 h-14 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
      {job.company?.name?.charAt(0)}
    </div>
        )
       }

        <div>
          <h3 className="font-semibold text-lg">{job.company?.name}</h3>
          <p className="text-sm text-gray-500">{job.location}</p>
        </div>
      </div>

      {/* Job Title */}
      <h2 className="text-xl font-bold mt-6">
        {job.title}
      </h2>
      <p className="text-gray-500 mt-3 line-clamp-2">
  {job.description}
</p>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mt-4">
  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
    <FaBriefcase size={12} />
    {job.jobType}
  </span>

  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
    <FaMoneyBillWave size={12} />
    ₹{job.salary} LPA
  </span>

  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
    {job.experienceLevel} Years
  </span>
</div>

      {/* Buttons */}
      <button
    onClick={() => navigate(`/description/${job._id}`)}
    className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
  >
    View Details
  </button>

    </div>
  );
};

export default JobCard;