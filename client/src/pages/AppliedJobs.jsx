import { useEffect, useState } from "react";
import API from "../utils/axios";

const AppliedJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const res = await API.get("/applied/jobs");

        if (res.data.success) {
          setJobs(res.data.applications);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchAppliedJobs();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10 px-5">
      <h1 className="text-3xl font-bold mb-6">
        Applied Jobs
      </h1>

      {jobs.length === 0 ? (
        <h2 className="text-gray-500">
          No Applied Jobs
        </h2>
      ) : (
        <div className="space-y-4">
  {jobs.map((item) => (
    <div
      key={item._id}
      className="bg-white rounded-xl shadow-md border p-6 hover:shadow-lg transition"
    >
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">
            {item.job.title}
          </h2>

          <p className="text-gray-500 mt-1">
            {item.job.company.name}
          </p>
        </div>

        <span
          className={`px-4 py-2 rounded-full text-sm font-semibold ${
            item.status === "accepted"
              ? "bg-green-100 text-green-700"
              : item.status === "rejected"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {item.status}
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6 text-gray-700">
        <p>
          <strong>Location:</strong> {item.job.location}
        </p>

        <p>
          <strong>Salary:</strong> ₹{item.job.salary.toLocaleString("en-IN")}
        </p>

        <p>
          <strong>Type:</strong> {item.job.jobType}
        </p>
      </div>

      <p className="text-gray-500 mt-6">
        Applied on {new Date(item.createdAt).toLocaleDateString()}
      </p>
    </div>
  ))}
</div>
      )}
    </div>
  );
};

export default AppliedJobs;