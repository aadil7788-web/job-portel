import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../utils/axios";
import toast from "react-hot-toast";

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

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
  const filteredJobs = jobs.filter((job) =>
  job.title.toLowerCase().includes(search.toLowerCase())
);
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this job?"
  );

  if (!confirmDelete) return;

  try {
    const res = await API.delete(`/job/${id}`);

    if (res.data.success) {
      toast.success(res.data.message);

      // UI se bhi remove kar do
      setJobs((prevJobs) =>
        prevJobs.filter((job) => job._id !== id)
      );
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to delete job"
    );
  }
};
  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Jobs</h1>

  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 ">
  <input
    type="text"
    placeholder="🔍 Search jobs..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full sm:w-auto border rounded-lg px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

        <Link
          to="/admin/jobs/create"
          className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2 rounded-lg text-center hover:bg-blue-700 transition"
        >
          + Create Job
        </Link>
      </div>
      <div className="my-6">     
</div>

      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div
              key={job._id}
              className="border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div>
                <h2 className="text-xl font-bold">{job.title}</h2>
                <p>{job.company?.name}</p>
              </div>

              <div className="flex gap-3">
  <Link
    to={`/admin/jobs/edit/${job._id}`}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
  >
    Edit
  </Link>
  <button
    onClick={() => handleDelete(job._id)}
    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
  >
    Delete
  </button>


  <Link
    to={`/admin/jobs/${job._id}/applicants`}
    className="bg-green-600 text-white px-4 py-2 rounded-lg"
  >
    Applicants
  </Link>
</div>
            </div>
          ))
        ) : (
          <p>No jobs found</p>
        )}
      </div>
    </div>
  );
};

export default AdminJobs;