import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Community from '../components/Community'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='min-h-screen bg-[#090b16] text-slate-100 light:bg-slate-50 light:text-slate-900'>
      <Navbar />
      <Hero />
      <Features />
      <Community />
      <Footer />
    </div>
  )
}

export default Home
