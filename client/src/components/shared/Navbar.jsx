import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import {  useSelector } from "react-redux";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
const { user } = useSelector((store) => store.auth);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Job<span className="text-emerald-500">Portal</span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="hover:text-red-500 transition">
            Home
          </Link>

          <Link to="/jobs" className="hover:text-red-500 transition">
            Jobs
          </Link>

          <Link to="/browse" className="hover:text-red-500 transition">
            Browse
          </Link>
        </div>

        {/* Desktop Buttons */}
        
        <div className="hidden md:flex gap-3">
  {user ? (
    <>
      <span className="font-semibold">
        Hi, {user.fullName}
      </span>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
    </>
  ) : (
    <>
      <Link
        to="/login"
        className="border px-4 py-2 rounded-lg hover:bg-gray-100 transition"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
      >
        Signup
      </Link>
    </>
  )}
</div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-4 bg-white shadow-md">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/jobs" onClick={() => setMenuOpen(false)}>
            Jobs
          </Link>

          <Link to="/browse" onClick={() => setMenuOpen(false)}>
            Browse
          </Link>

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
  className="bg-red-500 text-white py-2 rounded-lg text-center"
>
  Signup
</Link>

        </div>
      )}
      </div>
    </nav>
    
  );
};


export default Navbar;