import { Globe, Send } from 'lucide-react'

const Footer = () => {
  return (
    <footer id="about" className="bg-[#070912] light:bg-slate-100 text-white light:text-slate-900 px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <h2 className="text-3xl font-black">
              Time<span className="text-cyan-300">Pass.</span>
            </h2>
            <p className="text-slate-400 light:text-slate-600 mt-4 max-w-sm">
              Don't Just Pass Time. Make Moments!
              Connect, share, explore, and enjoy life together.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <h3 className="font-bold mb-4">Explore</h3>
              <div className="flex flex-col gap-3 text-slate-400 light:text-slate-600 text-sm">
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#community">Community</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4 text-slate-400 light:text-slate-600">
                {/* <Instagram /> */}
                <Globe />
                <Send />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 light:border-slate-300 mt-12 pt-7 text-center text-slate-500 text-sm">
          © 2026 Time Pass. All rights reserved. Made with ❤️
        </div>
      </div>
    </footer>
  )
}

export default Footer
