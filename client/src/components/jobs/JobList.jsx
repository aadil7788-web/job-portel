import { useSelector } from "react-redux";
import JobCard from "./JobCard";
import { all } from "axios";

const JobList = () => {
  const { allJobs } = useSelector((store) => store.job);
  console.log(allJobs)

  return (
    <div>
      {allJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {allJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-60">
          <p className="text-gray-500 text-lg">No jobs found.</p>
        </div>
      )}
    </div>
  );
};

export default JobList;
