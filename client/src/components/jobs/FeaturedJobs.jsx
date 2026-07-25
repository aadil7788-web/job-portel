import JobCard from "./JobCard";
import { useSelector } from "react-redux";



const FeaturedJobs = () => {
  const { allJobs } = useSelector((store) => store.job);
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Jobs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
 <div className="flex items-center justify-center mt-10 ">
          <button className="flex  px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-red-600 transition duration-300">
            View All Jobs →
          </button>
        </div>

        
      </div>
    </section>
  );
};

export default FeaturedJobs;