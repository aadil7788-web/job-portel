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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Login to your Job Portal account
        </p>

        {/* Form */}
        <form onSubmit={submitHandler} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

           <input
  type="email"
  name="email"
  autoComplete="email"
  value={input.email}
  onChange={changeEventHandler}
  placeholder="Enter your email"
  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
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
  autoComplete="current-password"
  value={input.password}
  onChange={changeEventHandler}
  placeholder="Enter your password"
  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
/>
<div className="text-right mb-4">
  <Link
    to="/forgot-password"
    className="text-blue-600 hover:underline"
  >
    Forgot Password?
  </Link>
</div>

          </div>

          {/* Login Button */}
          <button
  type="submit"
  disabled={loading}
  className={`w-full py-3 rounded-lg text-white font-semibold transition ${
    loading
      ? "bg-blue-400 cursor-not-allowed"
      : "bg-blue-500 hover:bg-blue-600"
  }`}
>
  {loading ? "Logging in..." : "Login"}
</button>

        </form>

        {/* Signup Link */}
        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-500 font-semibold hover:underline"
          >
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
