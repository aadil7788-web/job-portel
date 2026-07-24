import React from 'react'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../utils/axios";
import toast from "react-hot-toast";

const Signup = () => {
  const [input, setInput] = useState({
  fullName: "",
  email: "",
  phoneNumber: "",
  password: "",
  role: "student",
});
const [loading, setLoading] = useState(false);
const navigate = useNavigate();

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
    const res = await API.post("/register", input);

    if (res.data.success) {
      toast.success(res.data.message);
      navigate("/login");
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Registration Failed"
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

    <h2 className="text-3xl font-bold text-center mb-2">
      Create Account
    </h2>

    <p className="text-center text-gray-500 mb-6">
      Register to Job Portal
    </p>

   <form onSubmit={submitHandler} className="space-y-4">

      {/* Full Name */}
<div>
  <label className="block mb-2 font-medium">
    Full Name
  </label>

  <input
    type="text"
    name="fullName"
    value={input.fullName}
    onChange={changeEventHandler}
    placeholder="Enter your full name"
    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
      {/* Email */}
<div>
  <label className="block mb-2 font-medium">
    Email
  </label>

  <input
    type="email"
    name="email"
    value={input.email}
    onChange={changeEventHandler}
    placeholder="Enter your email"
    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
      {/* Phone */}
<div>
  <label className="block mb-2 font-medium">
    Phone Number
  </label>

  <input
    type="text"
    name="phoneNumber"
    value={input.phoneNumber}
    onChange={changeEventHandler}
    placeholder="Enter your phone number"
    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
      {/* Password */}
<div>
  <label className="block mb-2 font-medium">
    Password
  </label>

  <input
    type="password"
    name="password"
    value={input.password}
    onChange={changeEventHandler}
    placeholder="Enter your password"
    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
      {/* Role */}
<div>
  <label className="block mb-2 font-medium">
    Role
  </label>

  <select
    name="role"
    value={input.role}
    onChange={changeEventHandler}
    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="student">Student</option>
    <option value="recruiter">Recruiter</option>
  </select>
</div>
      {/* Signup Button */}
<button
  type="submit"
  disabled={loading}
  
  className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
>
  {loading ? "Creating Account..." : "Signup"}
 
</button>
    </form>

    <p className="text-center mt-6">
      Already have an account?{" "}
      <Link
        to="/login"
        className="text-blue-500 font-semibold"
      >
        Login
      </Link>
    </p>

  </div>
</div>
    </div>
  )
}

export default Signup
