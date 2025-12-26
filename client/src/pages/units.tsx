import { useState } from "react";
import { Link, useRoute } from "wouter";
import { motion } from "framer-motion";
import { Lock, Play, Check, Clock, Zap, ArrowLeft, BookOpen, Code, Trophy, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface Unit {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  xp: number;
  status: "completed" | "in-progress" | "locked" | "not-started";
  mastery: number;
  order: number;
}

export default function UnitsPage() {
  const [match, params] = useRoute("/curriculum/:pathId/units");
  const pathId = params?.pathId || "1";
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | "beginner" | "intermediate" | "advanced">("all");
  const [sortBy, setSortBy] = useState<"order" | "difficulty" | "mastery">("order");

  const pathTitle = {
    "1": "React Fundamentals",
    "2": "Advanced State Management",
    "3": "TypeScript Mastery",
  }[pathId] || "Course Units";

  const pathDescription = {
    "1": "Master the core concepts of React including components, hooks, and state management.",
    "2": "Learn Redux, Zustand, and context patterns for complex applications.",
    "3": "Write type-safe code with advanced TypeScript patterns.",
  }[pathId] || "Complete your learning journey";

  const units: Unit[] = [
    {
      id: "1",
      title: "Components & JSX Basics",
      description: "Learn how React components work and how to write JSX syntax.",
      duration: 8,
      difficulty: "beginner",
      xp: 100,
      status: "completed",
      mastery: 100,
      order: 1,
    },
    {
      id: "2",
      title: "State vs. Refs",
      description: "Understand when to use state for re-renders vs refs for persistence.",
      duration: 10,
      difficulty: "beginner",
      xp: 150,
      status: "in-progress",
      mastery: 65,
      order: 2,
    },
    {
      id: "3",
      title: "useEffect & Lifecycle",
      description: "Master side effects and component lifecycle with the useEffect hook.",
      duration: 12,
      difficulty: "beginner",
      xp: 150,
      status: "not-started",
      mastery: 0,
      order: 3,
    },
    {
      id: "4",
      title: "Custom Hooks",
      description: "Create reusable logic by building custom React hooks.",
      duration: 10,
      difficulty: "intermediate",
      xp: 200,
      status: "locked",
      mastery: 0,
      order: 4,
    },
    {
      id: "5",
      title: "Context API Deep Dive",
      description: "Learn Context API for state management without prop drilling.",
      duration: 12,
      difficulty: "intermediate",
      xp: 200,
      status: "locked",
      mastery: 0,
      order: 5,
    },
    {
      id: "6",
      title: "Performance Optimization",
      description: "Optimize React apps with useMemo, useCallback, and code splitting.",
      duration: 15,
      difficulty: "intermediate",
      xp: 250,
      status: "locked",
      mastery: 0,
      order: 6,
    },
    {
      id: "7",
      title: "Server Components & Streaming",
      description: "Build with React Server Components and streaming architecture.",
      duration: 12,
      difficulty: "advanced",
      xp: 300,
      status: "locked",
      mastery: 0,
      order: 7,
    },
    {
      id: "8",
      title: "Advanced Patterns & Design",
      description: "Master advanced patterns: render props, compound components, portals.",
      duration: 14,
      difficulty: "advanced",
      xp: 300,
      status: "locked",
      mastery: 0,
      order: 8,
    },
  ];

  const filteredUnits =
    selectedDifficulty === "all" ? units : units.filter((u) => u.difficulty === selectedDifficulty);

  const sortedUnits = [...filteredUnits].sort((a, b) => {
    if (sortBy === "order") return a.order - b.order;
    if (sortBy === "difficulty") {
      const diffOrder = { beginner: 0, intermediate: 1, advanced: 2 };
      return diffOrder[a.difficulty] - diffOrder[b.difficulty];
    }
    return b.mastery - a.mastery;
  });

  const totalXP = units.filter((u) => u.status === "completed").reduce((sum, u) => sum + u.xp, 0);
  const completedCount = units.filter((u) => u.status === "completed").length;
  const avgMastery = Math.round(
    units.filter((u) => u.mastery > 0).reduce((sum, u) => sum + u.mastery, 0) /
      units.filter((u) => u.mastery > 0).length
  );

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty === "beginner") return "bg-green-100 text-green-800 border-green-300";
    if (difficulty === "intermediate") return "bg-blue-100 text-blue-800 border-blue-300";
    return "bg-purple-100 text-purple-800 border-purple-300";
  };

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <Check className="w-5 h-5" />;
    if (status === "in-progress") return <Play className="w-5 h-5" />;
    if (status === "locked") return <Lock className="w-5 h-5" />;
    return <BookOpen className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b-2 border-black bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <Link href="/curriculum">
            <button className="mb-4 p-2 border-2 border-transparent hover:border-black hover:bg-muted transition-all inline-flex">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <h1 className="font-display font-black text-5xl md:text-6xl tracking-tighter uppercase mb-2">
            {pathTitle}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">{pathDescription}</p>
        </div>
      </div>

      {/* Progress Stats */}
      <div className="border-b-2 border-black bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            <div className="bg-white border-2 border-black p-4 text-center">
              <div className="font-display font-black text-3xl">{completedCount}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">Completed</div>
            </div>
            <div className="bg-white border-2 border-black p-4 text-center">
              <div className="font-display font-black text-3xl">{totalXP}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">XP Earned</div>
            </div>
            <div className="bg-white border-2 border-black p-4 text-center">
              <div className="font-display font-black text-3xl">{avgMastery}%</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">Avg Mastery</div>
            </div>
            <div className="bg-white border-2 border-black p-4 text-center col-span-3 md:col-span-1">
              <div className="font-display font-black text-3xl">{units.length}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase">Units</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Sort */}
      <div className="border-b-2 border-black bg-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="flex gap-3 flex-wrap">
              <span className="text-sm font-bold text-muted-foreground uppercase self-center">Difficulty:</span>
              {(["all", "beginner", "intermediate", "advanced"] as const).map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className={cn(
                    "px-4 py-2 font-bold uppercase text-sm border-2 transition-all",
                    selectedDifficulty === difficulty
                      ? "bg-black text-white border-black shadow-pop-sm"
                      : "bg-white border-black/20 hover:border-black"
                  )}
                >
                  {difficulty === "all" ? "All" : difficulty}
                </button>
              ))}
            </div>

            <div className="flex gap-3 ml-auto">
              <span className="text-sm font-bold text-muted-foreground uppercase self-center">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 font-bold uppercase text-sm border-2 border-black bg-white"
              >
                <option value="order">Order</option>
                <option value="difficulty">Difficulty</option>
                <option value="mastery">Mastery</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Units Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-6">
          {sortedUnits.map((unit, i) => (
            <motion.div
              key={unit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "border-2 border-black flex flex-col md:flex-row gap-6 p-6 transition-all",
                unit.status === "locked" ? "bg-gray-100 opacity-70" : "bg-white shadow-pop hover:shadow-pop-hover"
              )}
            >
              {/* Left: Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="text-xs font-mono font-bold text-muted-foreground uppercase mb-1">
                      Unit {unit.order.toString().padStart(2, "0")}
                    </div>
                    <h3 className="font-display font-black text-2xl uppercase leading-tight">{unit.title}</h3>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {unit.status !== "locked" && (
                      <div
                        className={cn(
                          "p-2 border-2 border-black flex items-center justify-center",
                          unit.status === "completed"
                            ? "bg-secondary text-black"
                            : unit.status === "in-progress"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {getStatusIcon(unit.status)}
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-lg text-muted-foreground mb-4">{unit.description}</p>

                <div className="flex flex-wrap gap-3 items-center">
                  <div className={cn("text-xs font-black px-3 py-1 border border-current", getDifficultyColor(unit.difficulty))}>
                    {unit.difficulty}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-bold">
                    <Clock className="w-4 h-4" />
                    {unit.duration} min
                  </div>
                  <div className="flex items-center gap-1 text-sm font-bold">
                    <Zap className="w-4 h-4 fill-current" />
                    {unit.xp} XP
                  </div>
                </div>
              </div>

              {/* Right: Progress & CTA */}
              <div className="flex flex-col gap-4 md:w-64 flex-shrink-0">
                {unit.status !== "locked" && unit.mastery > 0 && (
                  <div>
                    <div className="flex justify-between mb-1 text-xs font-bold">
                      <span>Mastery</span>
                      <span>{unit.mastery}%</span>
                    </div>
                    <div className="h-2 bg-muted border border-black/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${unit.mastery}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                )}

                <Link href={unit.status === "locked" ? "#" : `/unit/${unit.id}`}>
                  <button
                    disabled={unit.status === "locked"}
                    className={cn(
                      "w-full px-4 py-3 font-bold text-lg uppercase border-2 border-black transition-all flex items-center justify-center gap-2",
                      unit.status === "locked"
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : "bg-black text-white hover:bg-primary hover:border-primary shadow-pop hover:shadow-pop-hover active:shadow-pop-active active:translate-x-[2px] active:translate-y-[2px]"
                    )}
                  >
                    {unit.status === "completed" && <Check className="w-5 h-5" />}
                    {unit.status === "in-progress" && <Play className="w-5 h-5 fill-current" />}
                    {unit.status === "not-started" && <BookOpen className="w-5 h-5" />}
                    {unit.status === "locked" && <Lock className="w-5 h-5" />}
                    <span>
                      {unit.status === "completed" && "Review"}
                      {unit.status === "in-progress" && "Continue"}
                      {unit.status === "not-started" && "Start"}
                      {unit.status === "locked" && "Locked"}
                    </span>
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA at End */}
        <div className="mt-20 bg-black text-white p-12 border-2 border-black text-center">
          <h2 className="font-display font-black text-4xl uppercase mb-4">All Units Completed!</h2>
          <p className="text-lg text-gray-300 mb-6">
            Great work. Ready for the next challenge? Pick another path to expand your skills.
          </p>
          <Link href="/curriculum">
            <button className="px-8 py-4 bg-primary text-black font-bold text-lg uppercase border-2 border-black shadow-pop hover:shadow-pop-hover">
              Explore More Paths
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
