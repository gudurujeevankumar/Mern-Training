import { Menu } from "lucide-react"
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
const Navbar = () => {
  return (
    <nav className="h-[78px] flex items-center justify-between px-6 md:px-16 py-5 bg-slate-950/85 light:bg-white/90 backdrop-blur-lg sticky top-0 z-50 border-b border-white/10 light:border-slate-200">
      <Link to={"/"} className="text-3xl font-black tracking-tight">
        <span className="text-violet-400">Time</span>
        <span className="text-cyan-300">Pass.</span>
      </Link>

      <div className="hidden md:flex items-center gap-9 text-slate-300 light:text-slate-600 font-medium">
        <a href="#home" className="hover:text-cyan-300">Home</a>
        <a href="#features" className="hover:text-cyan-300">Features</a>
        <a href="#community" className="hover:text-cyan-300">Community</a>
        <a href="#about" className="hover:text-cyan-300">About</a>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link to={"/login"} className="hidden sm:block px-3 py-2.5 text-violet-300 light:text-violet-700 font-semibold">
          Log In
        </Link>
        
        <Link to={"/register"}>
          <button className="bg-gradient-to-r from-violet-600 to-cyan-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-violet-950/50 hover:scale-105 transition">
            Join Now
          </button>
        </Link>

        <button className="md:hidden text-slate-200 light:text-slate-700">
          <Menu />
        </button>
      </div>
    </nav>
  )
}

export default Navbar
