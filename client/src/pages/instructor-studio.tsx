import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Plus, Edit2, Eye, BarChart3, Users, BookOpen, Zap } from "lucide-react";
import { useState } from "react";

export default function InstructorStudio() {
  const [activeTab, setActiveTab] = useState<"courses" | "analytics" | "students">("courses");

  const courses = [
    {
      id: 1,
      title: "React Mastery Path",
      units: 12,
      students: 254,
      published: true,
      mastery: 73,
      status: "active",
    },
    {
      id: 2,
      title: "Advanced TypeScript",
      units: 8,
      students: 142,
      published: true,
      mastery: 68,
      status: "active",
    },
    {
      id: 3,
      title: "Web Performance (Draft)",
      units: 5,
      students: 0,
      published: false,
      mastery: 0,
      status: "draft",
    },
  ];

  const analytics = [
    { label: "Total Students", value: "396", change: "+12%" },
    { label: "Avg. Completion Rate", value: "73%", change: "+5%" },
    { label: "Avg. Mastery Score", value: "71%", change: "+2%" },
    { label: "Active Learners (7d)", value: "284", change: "-3%" },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <section className="flex flex-col md:flex-row gap-6 justify-between items-end">
          <div>
            <h1 className="font-display font-black text-6xl tracking-tighter uppercase mb-2">
              Instructor Studio
            </h1>
            <p className="text-xl text-muted-foreground font-medium">
              Design, track, and optimize your learning paths.
            </p>
          </div>

          <button className="px-8 py-4 bg-primary text-white font-bold text-lg uppercase border-2 border-black shadow-pop hover:shadow-pop-hover active:shadow-pop-active active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center gap-3">
            <Plus className="w-6 h-6" />
            <span>New Course</span>
          </button>
        </section>

        {/* Analytics Overview */}
        {activeTab === "courses" && (
          <>
            <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {analytics.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white border-2 border-black p-6 shadow-pop"
                >
                  <div className="text-sm font-bold text-muted-foreground uppercase mb-2">{stat.label}</div>
                  <div className="flex items-end justify-between">
                    <div className="font-display font-black text-4xl">{stat.value}</div>
                    <div className={`text-sm font-bold ${stat.change.startsWith("+") ? "text-green-600" : "text-orange-600"}`}>
                      {stat.change}
                    </div>
                  </div>
                </motion.div>
              ))}
            </section>

            {/* Courses List */}
            <section className="space-y-4">
              <h2 className="font-display font-bold text-2xl uppercase">Your Courses</h2>

              {courses.map((course) => (
                <motion.div
                  key={course.id}
                  whileHover={{ y: -4 }}
                  className="bg-white border-2 border-black p-6 shadow-pop grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-center"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-xl">{course.title}</h3>
                      <span className={`text-xs font-black px-2 py-1 border border-black ${course.published ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {course.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {course.units} units • {course.students} students
                    </div>
                  </div>

                  <div className="bg-muted p-4 border border-black/10">
                    <div className="text-xs text-muted-foreground mb-1 uppercase font-bold">Mastery Avg</div>
                    <div className="font-display font-black text-2xl mb-2">{course.mastery}%</div>
                    <div className="h-2 bg-white border border-black/10 overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${course.mastery}%` }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button className="w-full px-4 py-2 bg-black text-white font-bold uppercase text-sm hover:bg-primary transition-colors flex items-center justify-center gap-2">
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button className="w-full px-4 py-2 bg-white border-2 border-black font-bold uppercase text-sm hover:bg-muted transition-colors flex items-center justify-center gap-2">
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <div className="flex-1 p-3 bg-blue-50 border border-blue-200 text-center">
                      <div className="text-xs text-muted-foreground uppercase font-bold mb-1">Units</div>
                      <div className="font-display font-black text-2xl text-blue-900">{course.units}</div>
                    </div>
                    <div className="flex-1 p-3 bg-purple-50 border border-purple-200 text-center">
                      <div className="text-xs text-muted-foreground uppercase font-bold mb-1">Students</div>
                      <div className="font-display font-black text-2xl text-purple-900">{course.students}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </section>
          </>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <section className="space-y-6">
            <h2 className="font-display font-bold text-2xl uppercase">Learning Analytics</h2>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Engagement Over Time */}
              <div className="bg-white border-2 border-black p-6 shadow-pop">
                <h3 className="font-bold text-lg mb-4 uppercase">Student Engagement (Last 7 Days)</h3>
                <div className="space-y-3">
                  {[
                    { day: "Mon", active: 240 },
                    { day: "Tue", active: 280 },
                    { day: "Wed", active: 260 },
                    { day: "Thu", active: 310 },
                    { day: "Fri", active: 290 },
                    { day: "Sat", active: 200 },
                    { day: "Sun", active: 180 },
                  ].map((day) => (
                    <div key={day.day} className="flex items-center gap-4">
                      <span className="w-12 font-bold">{day.day}</span>
                      <div className="flex-1 h-8 bg-muted border border-black/10 overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${(day.active / 310) * 100}%` }} />
                      </div>
                      <span className="font-mono font-bold w-12">{day.active}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mastery Distribution */}
              <div className="bg-white border-2 border-black p-6 shadow-pop">
                <h3 className="font-bold text-lg mb-4 uppercase">Mastery Distribution</h3>
                <div className="space-y-3">
                  {[
                    { level: "Novice (0-30%)", count: 45, color: "bg-red-500" },
                    { level: "Intermediate (30-60%)", count: 120, color: "bg-yellow-500" },
                    { level: "Advanced (60-85%)", count: 180, color: "bg-blue-500" },
                    { level: "Master (85%+)", count: 51, color: "bg-green-500" },
                  ].map((level) => (
                    <div key={level.level} className="flex items-center gap-4">
                      <span className="w-40 text-sm font-bold">{level.level}</span>
                      <div className="flex-1 h-6 bg-muted border border-black/10 overflow-hidden">
                        <div className={`h-full ${level.color}`} style={{ width: `${(level.count / 396) * 100}%` }} />
                      </div>
                      <span className="font-mono font-bold w-12">{level.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <section className="space-y-6">
            <h2 className="font-display font-bold text-2xl uppercase">Your Students</h2>

            <div className="bg-white border-2 border-black overflow-hidden shadow-pop">
              <div className="grid grid-cols-6 gap-4 px-6 py-4 bg-black text-white font-bold uppercase text-sm border-b-2 border-black">
                <div className="col-span-2">Name</div>
                <div>Level</div>
                <div>XP</div>
                <div>Mastery</div>
                <div>Status</div>
              </div>

              {[
                { name: "Jordan Chen", level: 18, xp: 15250, mastery: 85, status: "active" },
                { name: "Alex Dev", level: 17, xp: 14890, mastery: 82, status: "active" },
                { name: "Casey Smith", level: 16, xp: 13450, mastery: 78, status: "active" },
                { name: "Morgan Lee", level: 12, xp: 8900, mastery: 65, status: "inactive" },
              ].map((student, i) => (
                <div key={i} className="grid grid-cols-6 gap-4 px-6 py-4 border-b border-black/10 hover:bg-muted items-center transition-colors">
                  <div className="col-span-2 font-bold">{student.name}</div>
                  <div className="font-mono font-bold">{student.level}</div>
                  <div className="font-mono text-sm">{student.xp.toLocaleString()}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{student.mastery}%</span>
                      <div className="w-16 h-2 bg-gray-200 border border-black/10 overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${student.mastery}%` }} />
                      </div>
                    </div>
                  </div>
                  <div className={`text-xs font-bold px-2 py-1 border border-black ${student.status === "active" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>
                    {student.status}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 border-t-2 border-black pt-8 mt-8">
          {(["courses", "analytics", "students"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-bold uppercase tracking-wider text-sm border-b-4 transition-colors ${
                activeTab === tab
                  ? "border-primary text-black"
                  : "border-transparent text-muted-foreground hover:text-black"
              }`}
            >
              {tab === "courses" ? "Courses" : tab === "analytics" ? "Analytics" : "Students"}
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
}
