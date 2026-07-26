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

const App = () => {
  const dispatch = useDispatch();   // ✅ App ke andar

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

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/description/:id" element={<JobDescription />} />
        <Route path="/applied-jobs" element={<AppliedJobs />} />
        <Route path="/admin/companies" element={<Companies />} />
        <Route path="/admin/companies/create" element={<CreateCompany />} />
        <Route path="/admin/company/:id" element={<CompanySetup />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;