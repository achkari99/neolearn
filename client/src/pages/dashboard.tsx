import Layout from "@/components/layout";
import { MOCK_USER, MOCK_QUESTS, MOCK_UNITS } from "@/lib/data";
import { motion } from "framer-motion";
import { Flame, CheckCircle2, Play, Lock, ArrowRight, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-12">
        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row gap-6 justify-between items-end">
          <div>
            <h1 className="font-display font-black text-5xl md:text-6xl tracking-tighter uppercase mb-2">
              Dashboard
            </h1>
            <p className="font-mono text-lg text-muted-foreground">
              Level {MOCK_USER.level} {MOCK_USER.rank} • {MOCK_USER.xp} XP
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white border-2 border-black p-3 shadow-pop flex items-center gap-3">
              <div className="bg-orange-500 text-white p-2 border-2 border-black">
                <Flame className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="font-black text-xl leading-none">{MOCK_USER.streak}</div>
                <div className="text-xs font-bold uppercase text-muted-foreground">Day Streak</div>
              </div>
            </div>
          </div>
        </section>

        {/* Continue Learning & Quests Grid */}
        <section className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Focus: Next Unit */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-display font-bold text-2xl uppercase border-b-2 border-black pb-2 inline-block">
              Next Up
            </h2>
            
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-white border-2 border-black p-6 shadow-pop relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 bg-secondary px-4 py-1 border-l-2 border-b-2 border-black font-bold text-sm uppercase">
                Recommended
              </div>
              
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center border-2 border-transparent group-hover:border-primary transition-colors">
                  <Play className="w-8 h-8 fill-current" />
                </div>
                <div>
                  <h3 className="font-display font-black text-3xl uppercase leading-tight mb-2 group-hover:text-primary transition-colors">
                    {MOCK_UNITS[1].title}
                  </h3>
                  <p className="font-medium text-muted-foreground max-w-md">
                    {MOCK_UNITS[1].description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm font-bold font-mono">
                  <span className="bg-muted px-2 py-1 border border-black/20">{MOCK_UNITS[1].duration}</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 border border-blue-200 uppercase">{MOCK_UNITS[1].type}</span>
                </div>
                
                <Link href="/unit/u2">
                  <button className="bg-black text-white px-6 py-2 font-bold uppercase hover:bg-primary hover:text-white transition-colors flex items-center gap-2">
                    Start Unit <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* Upcoming Units List */}
            <div className="space-y-4 pt-4">
              <h3 className="font-bold text-lg uppercase text-muted-foreground">Upcoming in Path</h3>
              {MOCK_UNITS.slice(2).map((unit) => (
                <div key={unit.id} className="flex items-center gap-4 p-4 border-2 border-dashed border-black/20 bg-muted/30 opacity-70">
                  <div className="p-2 bg-muted border-2 border-black/10">
                    <Lock className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{unit.title}</h4>
                    <p className="text-xs text-muted-foreground">{unit.description}</p>
                  </div>
                  <div className="font-mono text-sm">{unit.duration}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quests Sidebar */}
          <div className="space-y-6">
            <h2 className="font-display font-bold text-2xl uppercase border-b-2 border-black pb-2 inline-block">
              Daily Quests
            </h2>
            
            <div className="space-y-4">
              {MOCK_QUESTS.map((quest) => (
                <motion.div 
                  key={quest.id}
                  whileHover={{ scale: 1.02 }}
                  className={`border-2 border-black p-4 shadow-pop-sm ${quest.completed ? 'bg-secondary/20' : 'bg-white'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-black uppercase px-2 py-0.5 border border-black ${quest.type === 'daily' ? 'bg-accent text-white' : 'bg-blue-500 text-white'}`}>
                      {quest.type}
                    </span>
                    <div className="flex items-center gap-1 font-mono font-bold text-xs">
                      <Zap className="w-3 h-3" />
                      {quest.xp} XP
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center ${quest.completed ? 'bg-secondary' : 'bg-white'}`}>
                      {quest.completed && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                    <h4 className={`font-bold leading-tight ${quest.completed ? 'line-through opacity-50' : ''}`}>
                      {quest.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Ad / Nudge */}
            <div className="bg-black text-white p-6 border-2 border-black shadow-pop mt-8 relative overflow-hidden">
               <div className="relative z-10">
                 <h3 className="font-display font-black text-2xl uppercase mb-2">XP Freeze?</h3>
                 <p className="text-sm text-gray-300 mb-4">Protect your streak for 48 hours.</p>
                 <button className="w-full bg-secondary text-black font-bold uppercase py-2 border-2 border-white hover:bg-white transition-colors">
                   Equip - 500 XP
                 </button>
               </div>
               <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-accent blur-xl opacity-50" />
            </div>
          </div>

        </section>
      </div>
    </Layout>
  );
}
