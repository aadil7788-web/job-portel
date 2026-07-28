import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../utils/axios";
import toast from "react-hot-toast";

const CreatesJobs = () => {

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

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await API.get("/companies");

console.log(res.data);

        if (res.data.success) {
          setCompanies(res.data.companies);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchCompanies();
  }, []);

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
      const res = await API.post("/job/create", input);

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create job"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
      
  <div className="max-w-4xl mx-auto py-10 px-6">
    <div className="bg-white shadow-lg rounded-xl p-8">
      <h1 className="text-3xl font-bold mb-8">
        Create Job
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
          placeholder="Job Description"
          value={input.description}
          onChange={changeEventHandler}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="requirements"
          placeholder="Requirements (comma separated)"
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
          placeholder="Experience (Years)"
          value={input.experienceLevel}
          onChange={changeEventHandler}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="jobType"
          placeholder="Job Type (Full Time, Internship...)"
          value={input.jobType}
          onChange={changeEventHandler}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          name="position"
          placeholder="Number of Positions"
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
          {loading ? "Creating..." : "Create Job"}
        </button>

      </form>
    </div>
  </div>
);

};

export default CreatesJobs;


 



