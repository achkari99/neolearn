import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Lock, Play, Check, ArrowRight, Zap, BookOpen, Code, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface Path {
  id: string;
  title: string;
  description: string;
  units: number;
  duration: string;
  level: "beginner" | "intermediate" | "advanced";
  mastery: number;
  locked: boolean;
  status: "completed" | "in-progress" | "locked";
  icon: React.ReactNode;
}

export default function CurriculumPage() {
  const [selectedLevel, setSelectedLevel] = useState<"all" | "beginner" | "intermediate" | "advanced">("all");

  const paths: Path[] = [
    {
      id: "1",
      title: "React Fundamentals",
      description: "Master the core concepts of React including components, hooks, and state management.",
      units: 12,
      duration: "8-10 weeks",
      level: "beginner",
      mastery: 100,
      locked: false,
      status: "completed",
      icon: <Code className="w-6 h-6" />,
    },
    {
      id: "2",
      title: "Advanced State Management",
      description: "Learn Redux, Zustand, and context patterns for complex applications.",
      units: 8,
      duration: "6-8 weeks",
      level: "intermediate",
      mastery: 65,
      locked: false,
      status: "in-progress",
      icon: <Target className="w-6 h-6" />,
    },
    {
      id: "3",
      title: "TypeScript Mastery",
      description: "Write type-safe code with advanced TypeScript patterns.",
      units: 10,
      duration: "7-9 weeks",
      level: "intermediate",
      mastery: 45,
      locked: false,
      status: "in-progress",
      icon: <Code className="w-6 h-6" />,
    },
    {
      id: "4",
      title: "Performance & Optimization",
      description: "Optimize React applications for speed and memory efficiency.",
      units: 7,
      duration: "5-7 weeks",
      level: "advanced",
      mastery: 0,
      locked: true,
      status: "locked",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      id: "5",
      title: "Testing Best Practices",
      description: "Unit, integration, and E2E testing strategies with Jest and Playwright.",
      units: 9,
      duration: "6-8 weeks",
      level: "intermediate",
      mastery: 0,
      locked: true,
      status: "locked",
      icon: <Check className="w-6 h-6" />,
    },
    {
      id: "6",
      title: "Full-Stack Systems Design",
      description: "Build production-grade applications with scalable architecture.",
      units: 15,
      duration: "12-14 weeks",
      level: "advanced",
      mastery: 0,
      locked: true,
      status: "locked",
      icon: <BookOpen className="w-6 h-6" />,
    },
  ];

  const filteredPaths = selectedLevel === "all" ? paths : paths.filter((p) => p.level === selectedLevel);

  const getLevelBadgeColor = (level: string) => {
    if (level === "beginner") return "bg-green-100 text-green-800 border-green-300";
    if (level === "intermediate") return "bg-blue-100 text-blue-800 border-blue-300";
    return "bg-purple-100 text-purple-800 border-purple-300";
  };

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <Check className="w-5 h-5 fill-current" />;
    if (status === "in-progress") return <Play className="w-5 h-5 fill-current" />;
    return <Lock className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b-2 border-black bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <button className="mb-4 p-2 border-2 border-transparent hover:border-black hover:bg-muted transition-all inline-flex">
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
          </Link>
          <h1 className="font-display font-black text-5xl md:text-6xl tracking-tighter uppercase mb-2">
            Curriculum
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Comprehensive skill paths designed for mastery. Choose your starting point and progress through micro-units with immediate feedback.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-3 flex-wrap mb-12">
          <span className="text-sm font-bold text-muted-foreground uppercase self-center">Filter by Level:</span>
          {(["all", "beginner", "intermediate", "advanced"] as const).map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={cn(
                "px-4 py-2 font-bold uppercase text-sm border-2 transition-all",
                selectedLevel === level
                  ? "bg-black text-white border-black shadow-pop-sm"
                  : "bg-white border-black/20 hover:border-black"
              )}
            >
              {level === "all" ? "All Paths" : level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>

        {/* Paths Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPaths.map((path, i) => (
            <motion.div
              key={path.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "border-2 border-black flex flex-col h-full transition-all",
                path.status === "locked" ? "bg-gray-100 opacity-75" : "bg-white shadow-pop hover:shadow-pop-hover"
              )}
            >
              {/* Header */}
              <div className="p-6 pb-4 border-b-2 border-black flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className={cn(
                    "p-3 border-2 border-black",
                    path.status === "locked" ? "bg-gray-300 text-gray-600" : "bg-black text-white"
                  )}>
                    {path.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-black text-lg uppercase leading-tight mb-1">{path.title}</h3>
                    <div className={cn(
                      "text-xs font-bold px-2 py-1 border border-current inline-block",
                      getLevelBadgeColor(path.level)
                    )}>
                      {path.level}
                    </div>
                  </div>
                </div>
                {path.status !== "locked" && (
                  <div className={cn(
                    "p-2 border-2 border-black",
                    path.status === "completed" ? "bg-secondary text-black" : "bg-blue-100 text-blue-800"
                  )}>
                    {getStatusIcon(path.status)}
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col gap-4">
                <p className="text-sm leading-relaxed">{path.description}</p>

                {path.status !== "locked" && (
                  <>
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between mb-1 text-xs font-bold">
                        <span>Mastery</span>
                        <span>{path.mastery}%</span>
                      </div>
                      <div className="h-2 bg-muted border border-black/10 overflow-hidden">
                        <div className="h-full bg-primary transition-all" style={{ width: `${path.mastery}%` }} />
                      </div>
                    </div>
                  </>
                )}

                <div className="grid grid-cols-2 gap-2 text-xs font-mono font-bold">
                  <div className="bg-muted border border-black/10 p-2 text-center">{path.units} Units</div>
                  <div className="bg-muted border border-black/10 p-2 text-center">{path.duration}</div>
                </div>
              </div>

              {/* Footer - CTA */}
              <div className="p-6 pt-4 border-t-2 border-black">
                {path.status === "locked" ? (
                  <div className="flex items-center gap-2 justify-center text-sm font-bold text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span>Complete prerequisites</span>
                  </div>
                ) : (
                  <Link href={`/curriculum/${path.id}/units`}>
                    <button className="w-full px-4 py-3 bg-black text-white font-bold uppercase hover:bg-primary transition-colors flex items-center justify-center gap-2 border-2 border-black">
                      <span>{path.status === "completed" ? "Review" : "Continue"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <section className="mt-20 bg-black text-white p-12 border-t-2 border-black">
        <div className="container mx-auto text-center space-y-6">
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase">Ready to Master Code?</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Pick a path and start building. The first unit is free, no credit card required.
          </p>
          <Link href="/dashboard">
            <button className="px-8 py-4 bg-primary text-black font-bold text-lg uppercase border-2 border-black shadow-pop hover:shadow-pop-hover active:shadow-pop-active active:translate-x-[2px] active:translate-y-[2px] transition-all">
              Start Learning
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
