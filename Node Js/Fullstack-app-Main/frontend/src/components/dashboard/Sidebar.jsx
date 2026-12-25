import {
  Compass,
  Heart,
  Home,
  LogOut,
  MessageCircle,
  PlusSquare,
  Search,
  Settings,
  User,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { clearStoredAuth } from "../../utils/auth";

const Sidebar = () => {
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: "Home", link: "/dashboard", end: true },
    { icon: Search, label: "Search", link: "/dashboard" },
    { icon: Compass, label: "Explore", link: "/dashboard" },
    { icon: MessageCircle, label: "Messages", link: "/dashboard" },
    { icon: Heart, label: "Notifications", link: "/dashboard" },
    { icon: PlusSquare, label: "Create Post", link: "/dashboard/createpost" },
    { icon: User, label: "Profile", link: "/dashboard" },
  ];

  const handleLogout = () => {
    clearStoredAuth();
    toast.success("Logout Successfull")
    navigate("/");
  };

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64 bg-slate-950 light:bg-white border-r border-white/10 light:border-slate-100 px-6 py-8 flex-col z-30">
      <Link to="/" className="text-3xl font-bold mb-12">
        <span className="text-violet-400">Time</span>
        <span className="text-cyan-300">Pass.</span>
      </Link>

      <nav className="space-y-3">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.link}
            end={item.end}
            className={({ isActive }) =>
              `w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition ${
                isActive && item.label !== "Search" && item.label !== "Explore" && item.label !== "Messages" && item.label !== "Notifications" && item.label !== "Profile"
                  ? "bg-gradient-to-r from-violet-500/15 to-cyan-500/15 text-cyan-200 light:text-violet-700"
                  : "text-slate-300 light:text-slate-600 hover:bg-white/5 light:hover:bg-slate-50 hover:text-cyan-300 light:hover:text-violet-600"
              }`
            }
          >
            <item.icon size={21} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-2">
        <button className="flex items-center gap-4 px-4 py-3.5 text-slate-300 light:text-slate-600 hover:bg-white/5 light:hover:bg-slate-50 rounded-xl w-full">
          <Settings size={21} />
          <span className="text-sm font-medium">Settings</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3.5 text-rose-400 hover:bg-rose-500/10 rounded-xl w-full"
        >
          <LogOut size={21} />
          <span className="text-sm font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

