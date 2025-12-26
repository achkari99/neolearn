import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Crown, Medal, TrendingUp, Zap, Award } from "lucide-react";
import { useState } from "react";

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState<"week" | "month" | "all">("week");

  const leaderboardData = [
    { rank: 1, name: "Jordan Chen", xp: 15250, level: 18, streak: 28, badge: "Crown Master" },
    { rank: 2, name: "Alex Dev", xp: 14890, level: 17, streak: 24, badge: "Streak Legend" },
    { rank: 3, name: "Casey Smith", xp: 13450, level: 16, streak: 21, badge: "Code Warrior" },
    { rank: 4, name: "Morgan Lee", xp: 12340, level: 15, streak: 18, badge: "" },
    { rank: 5, name: "Taylor Brown", xp: 11900, level: 14, streak: 16, badge: "" },
    { rank: 6, name: "Sam Johnson", xp: 10450, level: 13, streak: 14, badge: "" },
    { rank: 7, name: "Riley Park", xp: 9870, level: 12, streak: 12, badge: "" },
    { rank: 8, name: "Jamie White", xp: 8650, level: 11, streak: 10, badge: "" },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return "bg-yellow-100 border-yellow-400";
    if (rank === 2) return "bg-gray-100 border-gray-400";
    if (rank === 3) return "bg-orange-100 border-orange-400";
    return "bg-white";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 fill-yellow-500 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-orange-400" />;
    return null;
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <section className="flex flex-col md:flex-row gap-6 justify-between items-end">
          <div>
            <h1 className="font-display font-black text-6xl tracking-tighter uppercase mb-2">Leaderboard</h1>
            <p className="text-xl text-muted-foreground font-medium">Top engineers. Ranked by XP and streaks.</p>
          </div>

          <div className="flex gap-2">
            {(["week", "month", "all"] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-4 py-2 font-bold uppercase text-sm border-2 transition-all ${
                  timeframe === tf
                    ? "bg-black text-white border-black shadow-pop-sm"
                    : "bg-white border-black/20 hover:border-black"
                }`}
              >
                {tf === "week" ? "This Week" : tf === "month" ? "This Month" : "All Time"}
              </button>
            ))}
          </div>
        </section>

        {/* Top 3 Podium */}
        <section className="grid md:grid-cols-3 gap-6 mb-12">
          {leaderboardData.slice(0, 3).map((user, i) => {
            const heights = ["h-64", "h-80", "h-72"];
            return (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col justify-end ${heights[i]} ${getRankColor(user.rank)} border-2 border-black p-6 shadow-pop relative overflow-hidden`}
              >
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  {getRankIcon(user.rank)}
                  <span className="font-display font-black text-4xl opacity-20"># {user.rank}</span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display font-black text-3xl uppercase mb-2">{user.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      <span className="font-mono font-bold">{user.xp.toLocaleString()} XP</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-bold">Level {user.level}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🔥</span>
                      <span className="font-bold">{user.streak} Day Streak</span>
                    </div>
                  </div>
                  {user.badge && (
                    <div className="inline-block bg-black text-white px-3 py-1 font-bold text-xs uppercase border border-transparent">
                      {user.badge}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* Full Rankings Table */}
        <section className="bg-white border-2 border-black shadow-pop overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-black text-white font-bold uppercase text-sm sticky top-0 z-10 border-b-2 border-black">
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">Name</div>
            <div className="col-span-2">Level</div>
            <div className="col-span-3">XP</div>
            <div className="col-span-2">Streak</div>
          </div>

          {leaderboardData.slice(3).map((user, i) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-black/10 hover:bg-muted transition-colors items-center"
            >
              <div className="col-span-1 font-display font-black text-xl">{user.rank}</div>
              <div className="col-span-4">
                <div className="font-bold">{user.name}</div>
                {user.badge && <div className="text-xs text-muted-foreground">{user.badge}</div>}
              </div>
              <div className="col-span-2 font-mono font-bold">{user.level}</div>
              <div className="col-span-3 font-mono font-bold text-primary">{user.xp.toLocaleString()}</div>
              <div className="col-span-2 flex items-center gap-1">
                <span className="text-lg">🔥</span>
                <span className="font-bold">{user.streak}</span>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Your Rank Card */}
        <section className="bg-secondary border-2 border-black p-8 shadow-pop flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10">
            <Award className="w-48 h-48" />
          </div>

          <div className="relative z-10">
            <div className="text-sm font-mono text-muted-foreground uppercase mb-2">Your Current Rank</div>
            <div className="flex items-center gap-4">
              <div className="font-display font-black text-6xl">#42</div>
              <div>
                <div className="font-bold text-2xl">You</div>
                <div className="text-sm text-muted-foreground">45 positions away from top 10</div>
              </div>
            </div>
          </div>

          <button className="relative z-10 px-6 py-3 bg-black text-white font-bold uppercase hover:bg-primary transition-colors border-2 border-black">
            View Your Profile
          </button>
        </section>
      </div>
    </Layout>
  );
}
