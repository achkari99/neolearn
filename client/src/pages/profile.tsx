import Layout from "@/components/layout";
import { MOCK_USER } from "@/lib/data";
import { motion } from "framer-motion";
import { Badge, Flame, Zap, Trophy, Target, Calendar, BarChart3 } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "achievements" | "settings">("overview");

  const achievements = [
    { title: "First Blood", desc: "Complete your first unit", date: "Dec 15, 2024", icon: "🩸" },
    { title: "Streak Master", desc: "Maintain a 7-day streak", date: "Dec 20, 2024", icon: "🔥" },
    { title: "Syntax Ninja", desc: "Perfect 5 code challenges", date: "Dec 22, 2024", icon: "🥷" },
    { title: "Teaching Assistant", desc: "Provide 10 peer reviews", date: "Dec 24, 2024", icon: "👨‍🏫" },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Profile Header */}
        <section className="bg-white border-2 border-black p-8 shadow-pop relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary opacity-10 blur-3xl" />
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
              <div className="w-32 h-32 bg-black border-2 border-black text-white flex items-center justify-center text-6xl font-bold rounded-full shadow-pop">
                {MOCK_USER.name[0]}
              </div>
              
              <div className="flex-1">
                <h1 className="font-display font-black text-5xl uppercase tracking-tighter mb-2">
                  {MOCK_USER.name}
                </h1>
                <p className="text-2xl font-bold mb-4">{MOCK_USER.rank}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-muted border border-black/10">
                    <div className="font-mono text-xs text-muted-foreground uppercase">Level</div>
                    <div className="font-display font-black text-3xl">{MOCK_USER.level}</div>
                  </div>
                  <div className="p-3 bg-muted border border-black/10">
                    <div className="font-mono text-xs text-muted-foreground uppercase">XP</div>
                    <div className="font-display font-black text-3xl">{(MOCK_USER.xp / 1000).toFixed(1)}k</div>
                  </div>
                  <div className="p-3 bg-muted border border-black/10 flex items-center gap-2">
                    <Flame className="w-5 h-5 fill-orange-500 text-orange-500" />
                    <div>
                      <div className="font-mono text-xs text-muted-foreground uppercase">Streak</div>
                      <div className="font-display font-black text-2xl">{MOCK_USER.streak}</div>
                    </div>
                  </div>
                  <div className="p-3 bg-muted border border-black/10">
                    <div className="font-mono text-xs text-muted-foreground uppercase">Rank</div>
                    <div className="font-display font-black text-lg">#42</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <div className="flex gap-2 border-b-2 border-black pb-2">
          {["overview", "achievements", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-bold uppercase tracking-wider text-sm border-b-4 transition-colors ${
                activeTab === tab
                  ? "border-primary text-black"
                  : "border-transparent text-muted-foreground hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        {activeTab === "overview" && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Stats */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-display font-bold text-2xl uppercase">Learning Stats</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: "Units Completed", value: "24", icon: Target },
                  { label: "Total Learning Hours", value: "48h", icon: Calendar },
                  { label: "Current Skill Level", value: "Advanced", icon: BarChart3 },
                  { label: "Avg Mastery", value: "73%", icon: Trophy },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="bg-white border-2 border-black p-6 shadow-pop">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-muted border border-black/10">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm uppercase text-muted-foreground">{stat.label}</span>
                      </div>
                      <div className="font-display font-black text-3xl">{stat.value}</div>
                    </div>
                  );
                })}
              </div>

              {/* Skill Breakdown */}
              <div className="bg-white border-2 border-black p-6 shadow-pop">
                <h3 className="font-bold text-lg uppercase mb-4">Mastery by Skill</h3>
                <div className="space-y-3">
                  {[
                    { skill: "React Hooks", mastery: 85 },
                    { skill: "State Management", mastery: 72 },
                    { skill: "TypeScript", mastery: 68 },
                    { skill: "Testing", mastery: 45 },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <span className="font-bold text-sm">{item.skill}</span>
                        <span className="font-mono text-xs">{item.mastery}%</span>
                      </div>
                      <div className="h-2 bg-muted border border-black/10 overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${item.mastery}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Recent Activity */}
            <div className="space-y-6">
              <h2 className="font-display font-bold text-2xl uppercase">Recent</h2>
              <div className="space-y-3">
                {[
                  { date: "Today", unit: "Effect Dependencies" },
                  { date: "Yesterday", unit: "State vs. Refs" },
                  { date: "Dec 22", unit: "Custom Hooks Patterns" },
                ].map((log, i) => (
                  <div key={i} className="border-l-4 border-primary pl-4 py-2">
                    <div className="font-mono text-xs text-muted-foreground">{log.date}</div>
                    <div className="font-bold">{log.unit}</div>
                  </div>
                ))}
              </div>

              {/* Badges */}
              <div>
                <h3 className="font-bold uppercase text-sm mb-3 text-muted-foreground">Badges Earned</h3>
                <div className="grid grid-cols-3 gap-2">
                  {["🥇", "⭐", "🔥", "🚀", "🎯", "💡"].map((badge, i) => (
                    <div key={i} className="text-3xl bg-muted border border-black/10 aspect-square flex items-center justify-center">
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((ach, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border-2 border-black p-6 shadow-pop hover:shadow-pop-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{ach.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg uppercase mb-1">{ach.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{ach.desc}</p>
                    <div className="font-mono text-xs text-primary">{ach.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-2xl space-y-6">
            <h2 className="font-display font-bold text-2xl uppercase">Preferences</h2>
            
            {[
              { label: "Email Notifications", desc: "Get daily quest reminders", enabled: true },
              { label: "Difficulty Level", desc: "Adjust challenge difficulty", enabled: true },
              { label: "Reduced Motion", desc: "Disable animations", enabled: false },
              { label: "Dark Mode", desc: "Coming soon", enabled: false },
            ].map((setting, i) => (
              <div key={i} className="bg-white border-2 border-black p-4 shadow-pop-sm flex items-center justify-between">
                <div>
                  <h3 className="font-bold">{setting.label}</h3>
                  <p className="text-sm text-muted-foreground">{setting.desc}</p>
                </div>
                <div className={`w-12 h-7 rounded-full border-2 border-black flex items-center ${setting.enabled ? 'bg-primary' : 'bg-muted'}`}>
                  <div className={`w-5 h-5 bg-white border border-black rounded-full transition-transform ${setting.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
              </div>
            ))}

            <button className="w-full bg-black text-white px-6 py-3 font-bold uppercase hover:bg-primary transition-colors mt-8">
              Save Preferences
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
