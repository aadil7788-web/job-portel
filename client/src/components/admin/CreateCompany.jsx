import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../utils/axios";
import toast from "react-hot-toast";

const CreateCompany = () => {
const [companyName, setCompanyName] = useState("");
const [loading, setLoading] = useState(false);
const navigate = useNavigate();

  const submitHandler = async (e) => {
  e.preventDefault();

  if (!companyName.trim()) {
    return toast.error("Company name is required");
  }

  try {
    setLoading(true);

    const res = await API.post("/company/register", {
     name: companyName,
    });

    if (res.data.success) {
      toast.success(res.data.message);
      navigate("/admin/companies");
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to register company"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-xl mx-auto py-10 px-6">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-6">
          Register Company
        </h1>

        <form onSubmit={submitHandler}>
            <input type="text" placeholder="company name" value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
           className="w-full border rounded-lg px-4 py-3 mb-5"/>
           
        
          <input
            type="text"
            value={companyName}
            onChange={(e) =>
              setCompanyName(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-3 mb-6"
            placeholder="Enter company name"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            {loading ? "creating...":"continue"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCompany;