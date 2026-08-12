import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import {  useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import API from "../../utils/axios";

const Navbar = () => {
 const [menuOpen, setMenuOpen] = useState(false);

const { user, loading } = useSelector((store) => store.auth);

const dispatch = useDispatch();
const navigate = useNavigate();

if (loading) {
  return null 
}


const handleLogout = async () => {
  try {
    await API.post("/logout");
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login");
  } catch (error) {
    toast.error("Failed to logout");
  }
};
  return (
    <nav className=" sticky bg-slate-950/90 text-white border-b border-white/10 shadow-md top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">


        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Job<span className="text-blue-500">Portal</span>
        </h1>

        {/* Desktop Menu */}
<div className="hidden md:flex items-center gap-8 font-medium">
  {user?.role === "student" ? (
    <>
      <Link to="/" className="hover:text-blue-500 transition">
        Home
      </Link>

      <Link to="/jobs" className="hover:text-blue-500 transition">
        Jobs
      </Link>

      <Link to="/browse" className="hover:text-blue-500 transition">
        Browse
      </Link>

      <Link to="/applied-jobs" className="hover:text-blue-500 transition">
        Applied Jobs
      </Link>
    </>
  ) : user?.role === "recruiter" ? (
    <>
      <Link
        to="/admin/dashboard"
        className="hover:text-blue-500 transition"
      >
        Dashboard
      </Link>

      <Link
        to="/admin/companies"
        className="hover:text-blue-500 transition"
      >
        Companies
      </Link>

      <Link
        to="/admin/jobs"
        className="hover:text-blue-500 transition"
      >
        Jobs
      </Link>
      <Link
  to="/admin/jobs/create"
  className="hover:text-blue-500 transition"
>
  Create Job
</Link>
    </>
  ) : (
    <>
      <Link to="/" className="hover:text-blue-500 transition">
        Home
      </Link>

      <Link to="/jobs" className="hover:text-blue-500 transition">
        Jobs
      </Link>

      <Link to="/browse" className="hover:text-blue-500 transition">
        Browse
      </Link>
    </>
  )}
</div>

        {/* Desktop Buttons */}
        
        <div className="hidden md:flex gap-3">
  {user ? (
    <>
      <span className="font-semibold">
        Hi, {user.fullName}
      </span>

      <button onClick={handleLogout}
      className="bg-blue-500 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
    </>
  ) : (
    <>
      <Link
        to="/login"
        className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2.5 font-semibold text-white hover:from-blue-600 hover:to-indigo-700 transition"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2.5 font-semibold text-white hover:from-blue-600 hover:to-indigo-700 transition"
      >
        Signup
      </Link>
    </>
  )}
</div>

{/* Mobile Menu Button */}
<button
  className="md:hidden text-3xl"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? <FiX /> : <FiMenu />}
</button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 border-t border-white/10 bg-slate-950 px-4 pb-5 pt-4 shadow-xl">

         {user?.role === "recruiter" ? (
  <>
    <Link
      to="/admin/dashboard"
      onClick={() => setMenuOpen(false)}
    >
      Dashboard
    </Link>

    <Link
      to="/admin/companies"
      onClick={() => setMenuOpen(false)}
    >
      Companies
    </Link>

    <Link
      to="/admin/jobs"
      onClick={() => setMenuOpen(false)}
    >
      Jobs
    </Link>
    <Link
      to="/admin/jobs/create"
      onClick={() => setMenuOpen(false)}
    >
      Create Job
    </Link>
  </>
) : (
  <>
    <Link
      to="/"
      onClick={() => setMenuOpen(false)}
    >
      Home
    </Link>

    <Link
      to="/jobs"
      onClick={() => setMenuOpen(false)}
    >
      Jobs
    </Link>

    <Link
      to="/browse"
      onClick={() => setMenuOpen(false)}
    >
      Browse
    </Link>

    {user && (
      <Link
        to="/applied-jobs"
        onClick={() => setMenuOpen(false)}
      >
        Applied Jobs
      </Link>
    )}
  </>
)}

  {user ? (
  <>
    <span className="font-semibold">
      Hi, {user.fullName}
    </span>

    <button
      onClick={handleLogout}
      className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-400 transition hover:bg-red-500/20"
    >
      Logout
    </button>
  </>
) : (
  <>
    <Link
      to="/login"
      onClick={() => setMenuOpen(false)}
      className="border py-2 rounded-lg text-center"
    >
      Login
    </Link>

    <Link
      to="/signup"
      onClick={() => setMenuOpen(false)}
      className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-600 hover:to-indigo-700"
    >
      Signup
    </Link>
  </>
)}

        </div>
      )}
      </div>
    </nav>
    
  );
};


export default Navbar;