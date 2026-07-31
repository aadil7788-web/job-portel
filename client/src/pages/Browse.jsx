import JobSearch from "../components/jobs/JobSearch";
import JobList from "../components/jobs/JobList";
import useGetAllJobs from "../hooks/useGetAllJobs";
import { useSearchParams } from "react-router-dom"

const Browse = () => {
   const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  useGetAllJobs(keyword);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold">
            Browse Available Jobs
          </h1>
          <p className="text-gray-600 mt-2">
            Search thousands of opportunities from top companies.
          </p>
        </div>

        <div className="mb-8">
          <JobSearch />
        </div>

        <JobList />
      </div>
    </div>
  );
};

export default Browse;