import { Link } from "react-router-dom";
import { useState } from "react";
import API from "../utils/axios";
import toast from "react-hot-toast";
import{ useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authSlice";

const Login = () => {
  const [input,setInput] = useState({
    email:"",
    password:""
  })
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
  setInput({
    ...input,
    [e.target.name]: e.target.value,
  });
};
const submitHandler = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    const res = await API.post("/login", input);

    if (res.data.success) {
      dispatch(setUser(res.data.user));
      toast.success("welcome back!");
      navigate("/");
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || error.message
    );
  } setLoading(false);
};
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-4 flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

      {/* Login Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">

        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
            <span className="text-2xl font-bold text-white">
              J
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Login to your Job Portal account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submitHandler} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              autoComplete="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between">

              <label className="text-sm font-medium text-gray-300">
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-blue-400 transition hover:text-blue-300"
              >
                Forgot Password?
              </Link>

            </div>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                value={input.password}
                onChange={changeEventHandler}
                placeholder="Enter your password"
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

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-xl py-3.5 font-semibold text-white shadow-lg transition ${
              loading
                ? "cursor-not-allowed bg-blue-400"
                : "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-blue-500/20 hover:scale-[1.01] hover:from-blue-600 hover:to-indigo-700 active:scale-[0.99]"
            }`}
          >
            {loading ? "Logging in..." : "Sign In"}
          </button>

        </form>

        {/* Signup */}
        <p className="mt-7 text-center text-sm text-gray-400">
          Don't have an account?{" "}

          <Link
            to="/signup"
            className="font-semibold text-blue-400 transition hover:text-blue-300"
          >
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
