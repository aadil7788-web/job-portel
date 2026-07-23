import JobCard from "./JobCard";


const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹12 LPA",
    type: "Full Time",
    logo: "https://via.placeholder.com/60",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Microsoft",
    location: "Hyderabad",
    salary: "₹15 LPA",
    type: "Full Time",
    logo: "https://via.placeholder.com/60",
  },
  {
    id: 3,
    title: "MERN Stack Developer",
    company: "Amazon",
    location: "Pune",
    salary: "₹18 LPA",
    type: "Remote",
    logo: "https://via.placeholder.com/60",
  },
  {
    id: 4,
    title: "React Developer",
    company: "Infosys",
    location: "Noida",
    salary: "₹8 LPA",
    type: "Hybrid",
    logo: "https://via.placeholder.com/60",
  },
  {
    id: 5,
    title: "Node.js Developer",
    company: "TCS",
    location: "Mumbai",
    salary: "₹10 LPA",
    type: "Full Time",
    logo: "https://via.placeholder.com/60",
  },
  {
    id: 6,
    title: "Software Engineer",
    company: "Adobe",
    location: "Gurgaon",
    salary: "₹20 LPA",
    type: "Remote",
    logo: "https://via.placeholder.com/60",
  },
];

const FeaturedJobs = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Jobs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        
 <div className="flex items-center justify-center mt-10 ">
          <button className="flex  px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-red-600 transition duration-300">
            View All Jobs →
          </button>
        </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;