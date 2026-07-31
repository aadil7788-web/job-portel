import JobSearch from "../components/jobs/JobSearch";
import JobList from "../components/jobs/JobList";
import useGetAllJobs from "../hooks/useGetAllJobs";

const Jobs = () => {
   useGetAllJobs();
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Find Your Dream Job
      </h1>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1">
          <JobSearch />
          
        </div>

        {/* Jobs */}
        <div className="lg:col-span-3">
          <JobList />
        </div>
      </div>
    </div>
  );
};

export default Jobs;