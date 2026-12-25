import { Heart, Home, MessageCircle, PlusSquare, Search, User } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import ThemeToggle from "../ThemeToggle";
import { DEFAULT_AVATAR, getStoredUser } from "../../utils/auth";

const Dashboard = () => {
  const user = getStoredUser();
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900">
      <Sidebar />

      {/* Top Navbar */}
      <header className="lg:ml-64 bg-slate-950 light:bg-white border-b border-white/10 light:border-slate-200 sticky top-0 z-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between">
          <Link to="/dashboard" className="lg:hidden text-2xl font-bold">
            <span className="text-violet-400">Time</span>
            <span className="text-cyan-300">Pass.</span>
          </Link>

          <div className="hidden sm:flex items-center gap-3 bg-white/[0.06] light:bg-slate-100 rounded-xl px-4 py-3 w-72">
            <Search size={19} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search people, posts..."
              className="bg-transparent outline-none text-sm w-full text-slate-100 light:text-slate-900 placeholder:text-slate-500"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <ThemeToggle />

            <button className="relative p-2 text-slate-300 light:text-slate-600">
              <Heart size={22} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full" />
            </button>

            <img
              src={user?.profile_url || DEFAULT_AVATAR}
              alt={user?.username || "Profile"}
              onError={(e) => {
                e.currentTarget.src = DEFAULT_AVATAR;
              }}
              className="w-9 h-9 rounded-full object-cover cursor-pointer"
            />
          </div>
        </div>
      </header>

      <Outlet />

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-950 light:bg-white border-t border-white/10 light:border-slate-200 px-5 py-3 flex items-center justify-around">
        <NavLink to="/dashboard" end className="text-purple-600">
          <Home size={23} />
        </NavLink>
        <button className="text-slate-500">
          <Search size={23} />
        </button>
        <NavLink to="/dashboard/createpost" className="text-slate-500">
          <PlusSquare size={23} />
        </NavLink>
        <button className="text-slate-500">
          <MessageCircle size={23} />
        </button>
        <button className="text-slate-500">
          <User size={23} />
        </button>
      </nav>
    </div>
  );
};

export default Dashboard;
