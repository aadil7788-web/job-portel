import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../utils/axios";

const AdminDashboard = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await API.get("/admin/jobs");

        if (res.data.success) {
          setJobs(res.data.jobs);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, []);

  const totalJobs = jobs.length;
  const totalApplicants = jobs.reduce(
    (total, job) => total + (job.applications?.length || 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold mb-8">
        Recruiter Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="bg-blue-600 text-white p-6 rounded-xl">
          <h2 className="text-xl">Total Jobs</h2>
          <p className="text-4xl font-bold mt-2">{totalJobs}</p>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-xl">
          <h2 className="text-xl">Total Applicants</h2>
          <p className="text-4xl font-bold mt-2">{totalApplicants}</p>
        </div>
      </div>

      <p className="text-sm text-gray-400">
  {new Date(jobs.createdAt).toLocaleDateString()}
</p>

      <div className="space-y-4">
        {jobs.slice(0, 5).map((job) => (
          <div
            key={job._id}
            className="border rounded-xl p-5 flex justify-between items-center"
          >
            <div>
              <h3 className="text-xl font-semibold">
                {job.title}
              </h3>

              <p className="text-gray-500">
                {job.company?.name}
              </p>
            </div>

            <Link
              to={`/admin/jobs/${job._id}/applicants`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              View Applicants
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;