import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../utils/axios";
import toast from "react-hot-toast";
const Applicants = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const res = await API.get(`/job/${id}/applicants`);

        if (res.data.success) {
          setJob(res.data.job);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchApplicants();
  }, [id]);
  const handleStatus = async (applicationId, status) => {
  try {
    const res = await API.post(
      `/application/status/${applicationId}/update`,
      { status }
    );

    if (res.data.success) {
      toast.success(res.data.message);

      setJob((prev) => ({
        ...prev,
        applications: prev.applications.map((app) =>
          app._id === applicationId
            ? { ...app, status: status.toLowerCase() }
            : app
        ),
      }));
    }
  } catch (error) {
    toast.error("Failed to update status");
  }
};

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-8">
        Applicants
      </h1>

      {job?.applications?.length > 0 ? (
        <div className="space-y-5">
          {job.applications.map((application) => (
            <div
              key={application._id}
              className="border rounded-xl p-5 shadow"
            >
              <h2 className="text-xl font-bold">
                {application.applicant.fullName}
              </h2>

              <p>Email: {application.applicant.email}</p>

              <p>Phone: {application.applicant.phoneNumber}</p>

              <p>
                Status:
                <span className="font-semibold ml-2">
                  {application.status}
                </span>
              </p>
              <div className="flex gap-3 mt-4">
  <button
    onClick={() =>
      handleStatus(application._id, "accepted")
    }
    className="bg-green-600 text-white px-4 py-2 rounded-lg"
  >
    Accept
  </button>

  <button
    onClick={() =>
      handleStatus(application._id, "rejected")
    }
    className="bg-red-600 text-white px-4 py-2 rounded-lg"
  >
    Reject
  </button>
</div>
            </div>
          ))}
        </div>
      ) : (
        <h2 className="text-gray-500">
          No Applicants Yet
        </h2>
      )}
    </div>
  );
};

export default Applicants;