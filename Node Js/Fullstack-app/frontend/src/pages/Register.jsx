import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ThemeToggle from "../components/ThemeToggle";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    age: "",
    email: "",
    gender: "",
    password: "",
    profile_url: "",
  });
  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleForm = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:8080/v1/register",
        formData
      );
      setFormData({
        username: "",
        age: "",
        email: "",
        gender: "",
        password: "",
        profile_url: "",
      });
      toast.success(data.message, { position: "top-center" });
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message, {
        position: "top-center",
      });
    }
  };
  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-[#090b16] light:bg-slate-50 px-4 py-10 text-slate-100 light:text-slate-900"
    >
      <div
        className="w-full max-w-lg bg-slate-900/90 light:bg-white border border-white/10 light:border-slate-200 rounded-2xl
        shadow-xl shadow-black/30 p-8 sm:p-10"
      >
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex text-sm font-medium text-cyan-300 light:text-cyan-700 transition hover:text-cyan-200"
          >
            &larr; Back to Home
          </Link>
          <ThemeToggle />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 bg-gradient-to-br from-violet-600 to-cyan-500 rounded-2xl
            flex items-center justify-center mx-auto mb-4
            shadow-lg shadow-violet-950/50"
          >
            <span className="text-white text-2xl font-bold">N</span>
          </div>

          <h1 className="text-3xl font-bold text-white light:text-slate-900">Create Account</h1>

          <p className="text-slate-400 light:text-slate-600 text-sm mt-2">
            Fill in your details to get started.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleForm} className="space-y-5">
          {/* Username */}
          <div>
            <label
              className="block text-sm font-semibold
              text-slate-300 light:text-slate-700 mb-2"
            >
              Username
            </label>

            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInput}
              placeholder="Enter your username"
              className="w-full px-4 py-3 rounded-xl
                border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50
                text-slate-100 light:text-slate-900 text-sm outline-none transition
                focus:bg-white/[0.07] focus:border-violet-400
                focus:ring-4 focus:ring-violet-400/15
                placeholder:text-slate-500"
            />
          </div>

          {/* Age and Gender */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="block text-sm font-semibold
                text-slate-300 light:text-slate-700 mb-2"
              >
                Age
              </label>

              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInput}
                placeholder="Enter age"
                className="w-full px-4 py-3 rounded-xl
                  border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50
                  text-slate-100 light:text-slate-900 text-sm outline-none transition
                  focus:bg-white/[0.07] focus:border-violet-400
                  focus:ring-4 focus:ring-violet-400/15
                  placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                className="block text-sm font-semibold
                text-slate-300 light:text-slate-700 mb-2"
              >
                Gender
              </label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleInput}
                className="w-full px-4 py-3 rounded-xl
                  border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50
                  text-sm text-slate-200 light:text-slate-900 outline-none
                  transition focus:bg-white/[0.07]
                  focus:border-violet-400
                  focus:ring-4 focus:ring-violet-400/15"
              >
                <option value="" disabled>
                  Select gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
          </div>

          {/* Email */}
          <div>
            <label
            className="block text-sm font-semibold
            text-slate-300 light:text-slate-700 mb-2"
            >
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInput}
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-xl
                border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50
                text-slate-100 light:text-slate-900 text-sm outline-none transition
                focus:bg-white/[0.07] focus:border-violet-400
                focus:ring-4 focus:ring-violet-400/15
                placeholder:text-slate-500"
            />
          </div>

          {/* Password */}
          <div>
            <label
              className="block text-sm font-semibold
              text-slate-300 light:text-slate-700 mb-2"
            >
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInput}
              placeholder="Create a strong password"
              className="w-full px-4 py-3 rounded-xl
                border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50
                text-slate-100 light:text-slate-900 text-sm outline-none transition
                focus:bg-white/[0.07] focus:border-violet-400
                focus:ring-4 focus:ring-violet-400/15
                placeholder:text-slate-500"
            />

            <p className="text-xs text-slate-500 light:text-slate-600 mt-2">
              Use at least 8 characters for better security.
            </p>
          </div>

          {/* Profile URL */}
          <div>
            <label
              className="block text-sm font-semibold
              text-slate-300 light:text-slate-700 mb-2"
            >
              Profile Image URL{" "}
              <span className="font-normal text-slate-500">(optional)</span>
            </label>

            <input
              type="url"
              name="profile_url"
              value={formData.profile_url}
              onChange={handleInput}
              placeholder="https://example.com/avatar.jpg"
              className="w-full px-4 py-3 rounded-xl
                border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50
                text-slate-100 light:text-slate-900 text-sm outline-none transition
                focus:bg-white/[0.07] focus:border-violet-400
                focus:ring-4 focus:ring-violet-400/15
                placeholder:text-slate-500"
            />
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2">
            <input type="checkbox" className="mt-1 w-4 h-4 accent-violet-500" />

            <p className="text-sm text-slate-400 light:text-slate-600">
              I agree to the{" "}
              <a href="#" className="text-cyan-300 light:text-cyan-700 font-semibold">
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-cyan-300 light:text-cyan-700 font-semibold">
                Privacy Policy
              </a>
              .
            </p>
          </div>

          {/* Register Button */}
          <button
            className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-cyan-500
              hover:from-violet-500 hover:to-cyan-400 text-white rounded-xl
              font-semibold text-sm shadow-lg
              shadow-violet-950/40 transition-all
              active:scale-[0.99]"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-7">
          <p className="text-sm text-slate-400 light:text-slate-600">
            Already have an account?{" "}
            <Link to={"/login"}
              className="text-cyan-300 light:text-cyan-700
              font-semibold hover:text-cyan-200"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
