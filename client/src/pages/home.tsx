import Layout from "@/components/layout";
import { Link } from "wouter";
import Hero from "@/components/hero";
import { motion } from "framer-motion";
import { Play, Brain, Zap, Trophy, Users, BookOpen, Code, Target, ArrowRight, Check } from "lucide-react";

export default function Home() {
  const features = [
    { icon: Brain, title: "Active Recall", desc: "Build to learn. No passive watching.", color: "bg-blue-100" },
    { icon: Zap, title: "Spaced Repetition", desc: "AI-driven review timing for mastery.", color: "bg-yellow-100" },
    { icon: Code, title: "Real Code", desc: "Production-grade environments.", color: "bg-green-100" },
  ];

  const steps = [
    { num: "01", title: "Choose a Path", desc: "Pick your skill focus: React, TypeScript, DevOps, etc." },
    { num: "02", title: "Master Micro-Units", desc: "3–10 min lessons with immediate practice." },
    { num: "03", title: "Get Instant Feedback", desc: "Automatic grading + peer review options." },
    { num: "04", title: "Track Your Growth", desc: "Visual skill tree, streaks, badges, leaderboards." },
  ];

  const testimonials = [
    { name: "Jordan Chen", role: "Senior Engineer", quote: "Finally, a learning platform that respects my time." },
    { name: "Casey Smith", role: "Full-Stack Dev", quote: "The teach-back mechanism solidified concepts I'd been struggling with." },
    { name: "Morgan Lee", role: "Engineering Lead", quote: "Using this to onboard our junior engineers. Phenomenal." },
  ];

  const stats = [
    { label: "Students Learning", value: "12.5k+" },
    { label: "Units Completed", value: "87k+" },
    { label: "Avg Mastery", value: "76%" },
    { label: "Days Active", value: "1.2M+" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <nav className="border-b-2 border-black p-4 flex justify-between items-center bg-white sticky top-0 z-50">
        <div className="font-display font-black text-2xl tracking-tighter">
          NEO<span className="text-primary">LEARN</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <button className="font-bold text-sm uppercase px-4 py-2 hover:underline decoration-2">Login</button>
          </Link>
          <Link href="/dashboard">
            <button className="bg-black text-white font-bold text-sm uppercase px-6 py-2 border-2 border-black hover:bg-primary hover:border-primary transition-colors">
              Get Started
            </button>
          </Link>
        </div>
      </nav>
      
      <Hero />
      
      {/* Live Stats */}
      <section className="py-16 bg-white border-b-2 border-black">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-muted border-2 border-black/10 p-6 text-center"
            >
              <div className="font-display font-black text-4xl mb-1">{stat.value}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white border-b-2 border-black">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-black text-5xl md:text-6xl uppercase mb-16 text-center">How It Works</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="bg-white border-2 border-black p-8 shadow-pop h-full flex flex-col">
                  <div className="font-display font-black text-6xl text-primary/20 mb-4">{step.num}</div>
                  <h3 className="font-display font-black text-2xl uppercase mb-3">{step.title}</h3>
                  <p className="text-lg text-muted-foreground flex-1">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-black" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-black text-white border-b-2 border-black">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-black text-5xl md:text-6xl uppercase mb-16 text-center">Built for Serious Learners</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white text-black border-2 border-white p-8 shadow-pop space-y-4"
                >
                  <div className={`${feature.color} w-14 h-14 rounded-full flex items-center justify-center border-2 border-black`}>
                    <Icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="font-display font-black text-3xl uppercase">{feature.title}</h3>
                  <p className="text-lg">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum Preview */}
      <section className="py-24 bg-white border-b-2 border-black">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-black text-5xl md:text-6xl uppercase mb-4 text-center">Choose Your Path</h2>
          <p className="text-center text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            From beginner to advanced. React, TypeScript, system design, testing, and beyond.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { title: "React Fundamentals", units: 12, level: "Beginner" },
              { title: "Advanced State Mgmt", units: 8, level: "Intermediate" },
              { title: "TypeScript Mastery", units: 10, level: "Intermediate" },
              { title: "Full-Stack Systems", units: 15, level: "Advanced" },
            ].map((path, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-2 border-black p-6 shadow-pop hover:shadow-pop-hover transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-black text-xl uppercase flex-1">{path.title}</h3>
                  <span className={`text-xs font-black px-2 py-1 border border-black whitespace-nowrap ${
                    path.level === "Beginner" ? "bg-green-100 text-green-800" :
                    path.level === "Intermediate" ? "bg-blue-100 text-blue-800" :
                    "bg-purple-100 text-purple-800"
                  }`}>
                    {path.level}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground mb-4">{path.units} units • ~8 weeks</div>
                <div className="h-2 bg-muted border border-black/10 overflow-hidden">
                  <div className="h-full w-1/3 bg-primary" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/curriculum">
              <button className="px-8 py-4 bg-black text-white font-bold text-xl uppercase border-2 border-black shadow-pop hover:shadow-pop-hover active:shadow-pop-active active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center gap-3 mx-auto">
                Explore All Paths <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary border-b-2 border-black">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-black text-5xl md:text-6xl uppercase mb-16 text-center">Loved by Engineers</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border-2 border-black p-8 shadow-pop space-y-4"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-lg">⭐</span>
                  ))}
                </div>
                <p className="text-lg italic">"{testimonial.quote}"</p>
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white border-b-2 border-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary opacity-10 blur-3xl" />

        <div className="container mx-auto px-4 text-center relative z-10 space-y-8">
          <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter">
            Ready to Master Code?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The first unit is free. No credit card required. Start building in the next 30 seconds.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <button className="px-8 py-4 bg-primary text-black font-bold text-lg uppercase border-2 border-white shadow-pop hover:shadow-pop-hover active:shadow-pop-active active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center justify-center gap-2">
                Start Learning Now <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link href="/curriculum">
              <button className="px-8 py-4 bg-white text-black font-bold text-lg uppercase border-2 border-white hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                View Curriculum
              </button>
            </Link>
          </div>

          <div className="pt-8 border-t-2 border-white/20 max-w-2xl mx-auto">
            <p className="text-gray-400 text-sm mb-4">Join 12,500+ engineers improving their skills</p>
            <div className="flex justify-center gap-3 text-xs font-bold uppercase text-gray-300">
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> No credit card</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Free first unit</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 border-t-2 border-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="font-display font-black text-2xl tracking-tighter mb-4">
                NEO<span className="text-primary">LEARN</span>
              </div>
              <p className="text-gray-400">
                The anti-tutorial platform for engineers who want to build serious software.
              </p>
            </div>

            <div>
              <h3 className="font-bold uppercase text-sm mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/curriculum"><span className="hover:text-white transition-colors">Curriculum</span></Link></li>
                <li><Link href="/"><span className="hover:text-white transition-colors">Features</span></Link></li>
                <li><Link href="/"><span className="hover:text-white transition-colors">Pricing</span></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold uppercase text-sm mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold uppercase text-sm mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <div>© 2024 NEO-LEARN Inc. All rights reserved.</div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">Discord</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
