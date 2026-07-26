import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "../../utils/axios";
import { setCompanies } from "../../redux/companySlice";


const Companies = () => {
  const dispatch = useDispatch();

const { companies } = useSelector((store) => store.company);
useEffect(() => {
  const fetchCompanies = async () => {
    try {
      const res = await API.get("/companies");

      console.log("Companies API:", res.data);

      if (res.data.success) {
        dispatch(setCompanies(res.data.companies));
      }
    } catch (error) {
      console.log(error);
    }
  };

  fetchCompanies();
}, [dispatch]);
console.log("Redux companies:", companies);
 return (
  <div className="max-w-7xl mx-auto py-10 px-6">
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold">My Companies</h1>

      <Link
        to="/admin/companies/create"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        + New Company
      </Link>
    </div>

    <div className="bg-white shadow rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-4">Company</th>
            <th className="text-left p-4">Created</th>
            <th className="text-left p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {companies.length > 0 ? (
            companies.map((company) => (
              <tr key={company._id} className="border-t">
                <td className="p-4">{company.name}</td>

                <td className="p-4">
                  {new Date(company.createdAt).toLocaleDateString()}
                </td>

                <td className="p-4">
                  <Link
                    to={`/admin/company/${company._id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="3"
                className="text-center p-6 text-gray-500"
              >
                No companies found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);
};

export default Companies;