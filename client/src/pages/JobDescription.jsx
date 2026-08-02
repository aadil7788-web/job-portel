import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast"; 
import { USER_API_END_POINT } from "../utils/constant";

// Import the applyJobHandler function

const JobDescription = () => {
const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isApplied, setIsApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(
          `${USER_API_END_POINT}/job/${id}`,
          {
            withCredentials: true,
          }
        );
        console.log( res.data); // Log the response data for debugging

        if (res.data.success) {
          setJob(res.data.job);
          const applied = res.data.job.applications?.some((application) => application.user === res.data.userId);
          setIsApplied(applied);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);
  const applyJobHandler = async () => {
  try {
    const res = await axios.post(
      `${USER_API_END_POINT}/job/apply/${id}`,
      {},
      {
        withCredentials: true,
      }
    );

    if (res.data.success) {
      setIsApplied(true);
      toast.success(res.data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Something went wrong");
  }
};

  if (loading) return <h2 className="text-center mt-20">Loading...</h2>;

  if (!job)
    return <h2 className="text-center mt-20">Job Not Found</h2>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">{job.title}</h1>

            <p className="text-gray-600 mt-2">
              {job.company?.name}
            </p>
          </div>

          <button
  onClick={applyJobHandler}
  disabled={isApplied}
  className={`px-6 py-2 rounded-lg text-white ${
    isApplied
      ? "bg-gray-500 cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700"
  }`}
>
  {isApplied ? "Already Applied" : "Apply Now"}
</button>

        </div>

        <hr className="my-6" />

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <span className="font-semibold">Location :</span>{" "}
            {job.location}
          </div>

          <div>
            <span className="font-semibold">Salary :</span>{" "}
            ₹{job.salary}
          </div>

          <div>
            <span className="font-semibold">Experience :</span>{" "}
            {job.experienceLevel} Years
          </div>

          <div>
            <span className="font-semibold">Job Type :</span>{" "}
            {job.jobType}
          </div>

          <div>
            <span className="font-semibold">Position :</span>{" "}
            {job.position}
          </div>

          <div>
            <span className="font-semibold">Posted :</span>{" "}
            {new Date(job.createdAt).toLocaleDateString()}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-3">
            Description
          </h2>

          <p className="text-gray-700 leading-7">
            {job.description}
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-3">
            Requirements
          </h2>

          <ul className="list-disc ml-6 space-y-2">
            {job.requirements?.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;