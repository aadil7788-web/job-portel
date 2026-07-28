import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../utils/axios";
import toast from "react-hot-toast";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [companies, setCompanies] = useState([]);

  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    experienceLevel: "",
    jobType: "",
    position: "",
    companyId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobRes, companyRes] = await Promise.all([
          API.get(`/job/${id}`),
          API.get("/companies"),
        ]);

        if (jobRes.data.success) {
          const job = jobRes.data.job;

          setInput({
            title: job.title,
            description: job.description,
            requirements: job.requirements.join(","),
            salary: job.salary,
            location: job.location,
            experienceLevel: job.experienceLevel,
            jobType: job.jobType,
            position: job.position,
            companyId: job.company?._id,
          });
        }

        if (companyRes.data.success) {
          setCompanies(companyRes.data.companies);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [id]);

  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await API.put(`/job/${id}`, input);

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-8">
          Edit Job
        </h1>

        <form onSubmit={submitHandler} className="space-y-5">

          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={input.title}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={input.description}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="requirements"
            placeholder="Requirements"
            value={input.requirements}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={input.salary}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={input.location}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            name="experienceLevel"
            placeholder="Experience"
            value={input.experienceLevel}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="jobType"
            placeholder="Job Type"
            value={input.jobType}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            name="position"
            placeholder="Positions"
            value={input.position}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="companyId"
            value={input.companyId}
            onChange={changeEventHandler}
            className="w-full border p-3 rounded-lg"
          >
            <option value="">Select Company</option>

            {companies.map((company) => (
              <option key={company._id} value={company._id}>
                {company.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Updating..." : "Update Job"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditJob;
