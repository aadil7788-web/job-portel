import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import logout from "./redux/authSlice";
import { setUser } from "./redux/authSlice";
import API from "./utils/axios";
import { setLoading } from "./redux/authSlice";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import JobDescription from "./pages/JobDescription";
import AppliedJobs from "./pages/AppliedJobs";
import Companies from "./components/admin/Companies";
import CreateCompany from "./components/admin/CreateCompany";
import CompanySetup from "./components/admin/CompanySetup";
import CreatesJobs from "./components/admin/CreatesJobs";
import Applicants from "./components/admin/Applicant";
import AdminJobs from "./components/admin/AdminJobs";
import AdminDashboard from "./components/admin/AdminDashboard";
import EditJob from "./components/admin/EditJob";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import RecruiterRoute from "./components/shared/RecruiterRoute";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Jobs from "./pages/Jobs";
import Browse from "./pages/Browse";
import NotFound from "./pages/NotFound";
import { useSelector } from "react-redux";
import Loader from "./components/shared/Loader";

const App = () => {
  const dispatch = useDispatch();   

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await API.get("/profile");

        if (res.data.success) {
          dispatch(setUser(res.data.user));
        }
      } catch (error) {
        console.log("User not logged in");
      } finally {
        dispatch(setLoading(false));
      } 
    };

    fetchCurrentUser();
  }, [dispatch]);
const { loading } = useSelector((store) => store.auth);

if (loading) {
  return <Loader />;
}
  return (
      <div className="min-h-screen flex flex-col">
      <Navbar className="min-h-screen flex flex-col" />

      <main className="flex-1">
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/description/:id" element={<ProtectedRoute> <JobDescription /> </ProtectedRoute>} />
        <Route path="/applied-jobs" element={<ProtectedRoute> <AppliedJobs /> </ProtectedRoute>} />
        <Route path="/admin/companies" element={<RecruiterRoute><Companies /></RecruiterRoute>} />
        <Route path="/admin/companies/create" element={<RecruiterRoute><CreateCompany /> </RecruiterRoute>} />
        <Route path="/admin/company/:id" element={<RecruiterRoute> <CompanySetup /> </RecruiterRoute>} />
        <Route path="/admin/jobs/create" element={<RecruiterRoute> <CreatesJobs /> </RecruiterRoute>}/>
        <Route path="/admin/jobs/:id/applicants" element={ <RecruiterRoute> <Applicants /> </RecruiterRoute>}/>
        <Route path="/admin/jobs" element={<RecruiterRoute><AdminJobs /></RecruiterRoute>} />
        <Route path="/admin/dashboard" element={ <RecruiterRoute><AdminDashboard /></RecruiterRoute>} />
        <Route path="/admin/jobs/edit/:id" element={<RecruiterRoute> <EditJob /> </RecruiterRoute>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
        <Route path="/browse" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;