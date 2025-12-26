import { motion } from "framer-motion";
import { ArrowRight, Code, Zap } from "lucide-react";
import { Link } from "wouter";
import generatedHeroImage from "@assets/generated_images/abstract_neo-brutalist_3d_geometric_hero_element.png";

export default function Hero() {
  return (
    <div className="relative min-h-[100vh] flex flex-col justify-center overflow-hidden border-b-2 border-black bg-white">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-20 right-20 w-32 h-32 bg-secondary rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block bg-black text-white px-4 py-1 font-mono font-bold text-sm mb-4 transform -rotate-2 border-2 border-transparent hover:border-primary transition-colors">
              v2.0 PRODUCTION READY
            </div>
            <h1 className="font-display font-black text-6xl md:text-8xl leading-[0.9] tracking-tighter mb-6">
              MASTERY <br />
              FOR THE <span className="text-primary text-stroke-white drop-shadow-[4px_4px_0px_black]">BOLD</span>.
            </h1>
            <p className="text-xl md:text-2xl font-medium text-muted-foreground max-w-lg leading-relaxed">
              Stop watching tutorials. Start building production-grade systems. 
              Active recall, micro-units, and brutal feedback.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/dashboard">
              <button className="group relative px-8 py-4 bg-primary text-white font-bold text-xl uppercase tracking-wider border-2 border-black shadow-pop hover:shadow-pop-hover active:shadow-pop-active active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center gap-3 overflow-hidden">
                <span className="relative z-10">Start 7-Day Path</span>
                <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
              </button>
            </Link>
            
            <Link href="/curriculum">
              <button className="px-8 py-4 bg-white text-black font-bold text-xl uppercase tracking-wider border-2 border-black hover:bg-muted transition-colors flex items-center gap-3">
                <Code className="w-6 h-6" />
                <span>View Curriculum</span>
              </button>
            </Link>
          </motion.div>

          <div className="pt-8 border-t-2 border-black/10 flex gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 border border-black" />
              <span className="font-mono text-sm font-bold">Postgres DB</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 border border-black" />
              <span className="font-mono text-sm font-bold">TypeScript</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 border border-black" />
              <span className="font-mono text-sm font-bold">Docker</span>
            </div>
          </div>
        </div>

        {/* Right Content - 3D Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative hidden lg:block"
        >
          <motion.img 
            src={generatedHeroImage} 
            alt="Abstract 3D Shape" 
            className="w-full max-w-[600px] mx-auto drop-shadow-2xl"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          />
          
          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute top-1/4 -left-10 bg-white border-2 border-black p-4 shadow-pop max-w-[200px]"
          >
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 fill-secondary" />
              <span className="font-bold text-sm uppercase">Streak</span>
            </div>
            <div className="font-mono text-xs">14 Day Freeze Active</div>
          </motion.div>

          <motion.div 
             animate={{ y: [0, -15, 0] }}
             transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
             className="absolute bottom-1/4 -right-10 bg-black text-white border-2 border-white p-4 shadow-[4px_4px_0px_0px_#CCFF00] max-w-[220px]"
          >
            <div className="font-mono text-xs mb-1 text-secondary">Quest Complete</div>
            <div className="font-bold text-lg leading-tight">Mastering Async/Await Patterns</div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
