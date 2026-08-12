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
  const [showPassword, setShowPassword] = useState(false);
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
     <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-4 py-10 flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

      {/* Signup Card */}
      <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">

        {/* Logo */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
            <span className="text-2xl font-bold text-white">
              J
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Join our Job Portal and find your next opportunity
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={input.fullName}
              onChange={changeEventHandler}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Phone Number
            </label>

            <input
              type="tel"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
              placeholder="Enter your phone number"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={input.password}
                onChange={changeEventHandler}
                placeholder="Create a password"
                autoComplete="new-password"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-12 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Register As
            </label>

            <div className="grid grid-cols-2 gap-3">

              <label
                className={`cursor-pointer rounded-xl border p-3 text-center transition ${
                  input.role === "student"
                    ? "border-blue-500 bg-blue-500/10 text-blue-400"
                    : "border-white/10 bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  className="hidden"
                />

                <span className="font-medium">
                  Student
                </span>
              </label>

              <label
                className={`cursor-pointer rounded-xl border p-3 text-center transition ${
                  input.role === "recruiter"
                    ? "border-blue-500 bg-blue-500/10 text-blue-400"
                    : "border-white/10 bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  className="hidden"
                />

                <span className="font-medium">
                  Recruiter
                </span>
              </label>

            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className={`mt-2 w-full rounded-xl py-3.5 font-semibold text-white shadow-lg transition ${
              loading
                ? "cursor-not-allowed bg-blue-400"
                : "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-blue-500/20 hover:scale-[1.01] hover:from-blue-600 hover:to-indigo-700 active:scale-[0.99]"
            }`}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-blue-400 transition hover:text-blue-300"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Signup
