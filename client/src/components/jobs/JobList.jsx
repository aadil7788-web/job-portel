import { useSelector } from "react-redux";
import JobCard from "./JobCard";
import Loader from "../shared/Loader";

const JobList = () => {
  const { allJobs, searchedJobs, filter } = useSelector(
    (store) => store.job
    
  );

const { loading } = useSelector((store) => store.job);

if (loading) {
  return <Loader />;
}
  const jobs = searchedJobs.length > 0 ? searchedJobs : allJobs

  return (
    <div>
      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {jobs.map((job) => (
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