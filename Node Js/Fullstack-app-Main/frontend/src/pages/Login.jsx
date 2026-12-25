
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ThemeToggle from "../components/ThemeToggle";
import axiosInstance from "../api/axiosInstance";
import { setStoredAuth } from "../utils/auth";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const navigate = useNavigate()

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleForm = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axiosInstance.post("/v1/login", formData)
      setStoredAuth(data.token, data.user)
      toast.success(data.message, { position: "top-center" })
      navigate("/dashboard")
    } catch (error) {
      toast.error(error.response?.data?.message || error.message, { position: "top-center" })
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#090b16] light:bg-slate-50 px-4 py-10 text-slate-100 light:text-slate-900">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 light:border-slate-200 bg-slate-900/90 light:bg-white p-8 shadow-xl shadow-black/30 sm:p-10">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="inline-flex text-sm font-medium text-cyan-300 light:text-cyan-700 transition hover:text-cyan-200">
            &larr; Back to Home
          </Link>
          <ThemeToggle />
        </div>

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-950/50">
            <span className="text-2xl font-bold text-white">T</span>
          </div>
          <h1 className="text-3xl font-bold text-white light:text-slate-900">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-400 light:text-slate-600">
            Sign in to connect with your people and explore what&apos;s new.
          </p>
        </div>

        <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 py-3 text-sm font-semibold text-slate-200 light:text-slate-700 transition hover:bg-white/[0.08] light:hover:bg-slate-100">
          <svg width="19" height="19" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22
            9.21 3.6l6.85-6.85C35.9 2.38 30.47 0
            24 0 14.62 0 6.51 5.38 2.56 13.22l7.98
            6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15
            -3.09-.38-4.55H24v9.02h12.94c-.58 2.96
            -2.26 5.48-4.7 7.18l7.19 5.59
            c4.2-3.87 7.55-9.6 7.55-17.24z"/>
            <path fill="#FBBC05" d="M10.53 28.59a14.4
            14.4 0 0 1 0-9.18l-7.98-6.19a24
            24 0 0 0 0 21.56l7.98-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0
            11.93-2.13 15.91-5.8l-7.19-5.59c-2
            1.35-4.55 2.15-8.72 2.15-6.26
            0-11.57-4.22-13.47-9.91l-7.98
            6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Continue with Google
        </button>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10 light:bg-slate-200" />
          <span className="text-xs text-slate-500">OR CONTINUE WITH EMAIL</span>
          <div className="h-px flex-1 bg-white/10 light:bg-slate-200" />
        </div>

        <form onSubmit={handleForm} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300 light:text-slate-700">
              Email address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInput}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-white light:text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-4 focus:ring-violet-400/15"
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between">
              <label className="text-sm font-semibold text-slate-300 light:text-slate-700">
                Password
              </label>
              <a href="#" className="text-sm font-semibold text-cyan-300 light:text-cyan-700 hover:text-cyan-200">
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInput}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-white light:text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-4 focus:ring-violet-400/15"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-400 light:text-slate-600">
            <input type="checkbox" className="h-4 w-4 rounded accent-violet-500" />
            Remember me
          </label>

          <button className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition-all hover:shadow-violet-900/50 active:scale-[0.99]">
            Sign in to your account
          </button>
        </form>

        <div className="mt-7 text-center">
          <p className="text-sm text-slate-400 light:text-slate-600">
            Don&apos;t have an account?{" "}
            <Link to={"/register"} className="font-semibold text-cyan-300 light:text-cyan-700 hover:text-cyan-200">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
