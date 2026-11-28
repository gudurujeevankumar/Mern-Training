import { Image, Users, MessageCircle, Video, ArrowRight } from "lucide-react"
const Features = () => {
  const features = [
    {
      icon: Image,
      title: "Share Your Moments",
      description:
        "Share your favorite photos and videos with friends and the world.",
      color: "bg-cyan-400/10 text-cyan-300",
    },
    {
      icon: Users,
      title: "Connect With People",
      description:
        "Find new friends, follow creators, and build your own community.",
      color: "bg-violet-400/10 text-violet-300",
    },
    {
      icon: MessageCircle,
      title: "Chat & Connect",
      description:
        "Chat with friends and keep your conversations alive.",
      color: "bg-indigo-400/10 text-indigo-300",
    },
    {
      icon: Video,
      title: "Watch & Explore",
      description:
        "Discover entertaining videos, trending content, and new ideas.",
      color: "bg-sky-400/10 text-sky-300",
    },
  ];
  return (
    <section id="features" className="px-6 md:px-16 py-24 bg-[#0d1020] light:bg-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cyan-300 font-bold uppercase tracking-widest text-sm">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white light:text-slate-900 mt-4">
            Everything You Love,
            <span className="text-violet-300"> In One Place.</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 mt-5">
            More than just a social media app. It's your space
            to express, connect, and enjoy.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-3xl border border-white/10 light:border-slate-200 bg-white/[0.03] light:bg-white hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/30 transition group"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${feature.color} group-hover:scale-110 transition`}>
                  <Icon size={30} />
                </div>
                <h3 className="text-xl font-bold mt-7 text-white light:text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-slate-400 light:text-slate-600 mt-3 leading-relaxed">
                  {feature.description}
                </p>
                <ArrowRight className="mt-6 text-cyan-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

export default Features
