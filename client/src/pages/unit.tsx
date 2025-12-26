import { useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, Check, Code2, Play, RefreshCw, Send, Sparkles, Lightbulb, MessageSquare, ClipboardList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function UnitPage() {
  const [match, params] = useRoute("/unit/:id");
  const [activeTab, setActiveTab] = useState<"learn" | "practice" | "teach-back">("learn");
  const [code, setCode] = useState(`function Counter() {
  const [count, setCount] = React.useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [teachBackText, setTeachBackText] = useState("");
  const [hintShown, setHintShown] = useState(false);

  // Mock checking code
  const handleCheck = () => {
    setFeedback("running");
    setTimeout(() => {
      setFeedback("success");
      setTimeout(() => setActiveTab("teach-back"), 2000);
    }, 1500);
  };

  const handleSubmitTeachBack = () => {
    if (teachBackText.trim()) {
      alert(`Your explanation: "${teachBackText}"\n\nGood job! This helps solidify your learning.`);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b-2 border-black bg-white flex items-center justify-between px-6 z-20">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <button className="p-2 border-2 border-transparent hover:border-black hover:bg-muted transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div>
            <div className="text-xs font-mono font-bold text-muted-foreground uppercase">Unit 02</div>
            <h1 className="font-display font-bold text-lg leading-none">State vs. Refs</h1>
          </div>
        </div>

        <div className="flex items-center bg-muted border-2 border-black/10 p-1 rounded-sm gap-1">
          <button 
            onClick={() => setActiveTab("learn")}
            className={cn(
              "px-4 py-1.5 font-bold text-sm uppercase transition-all",
              activeTab === "learn" ? "bg-white border-2 border-black shadow-sm" : "text-muted-foreground hover:text-black"
            )}
          >
            Learn
          </button>
          <button 
            onClick={() => setActiveTab("practice")}
            className={cn(
              "px-4 py-1.5 font-bold text-sm uppercase transition-all",
              activeTab === "practice" ? "bg-white border-2 border-black shadow-sm" : "text-muted-foreground hover:text-black"
            )}
          >
            Practice
          </button>
          <button 
            onClick={() => setActiveTab("teach-back")}
            className={cn(
              "px-4 py-1.5 font-bold text-sm uppercase transition-all",
              activeTab === "teach-back" ? "bg-white border-2 border-black shadow-sm" : "text-muted-foreground hover:text-black"
            )}
          >
            Explain
          </button>
        </div>

        <div className="w-32 h-2 bg-muted border border-black/20 rounded-full overflow-hidden">
          <div className="w-1/3 h-full bg-primary" />
        </div>
      </header>

      {/* Main Split View */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left: Content */}
        <div className={cn(
          "flex-1 overflow-y-auto p-8 lg:p-12 transition-all duration-300 border-r-2 border-black bg-white",
          activeTab === "learn" ? "w-full" : "hidden lg:block lg:w-1/3 lg:flex-none"
        )}>
          <div className="max-w-2xl mx-auto space-y-8">
            <div>
              <h2 className="font-display font-black text-3xl uppercase mb-4">When to use State?</h2>
              <p className="text-lg leading-relaxed mb-4">
                In React, <strong>state</strong> triggers a re-render. If you need the UI to update when data changes, use state.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
                <p className="m-0 text-blue-900 font-bold text-lg">
                  Key Rule: If it's on screen, it's likely state.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display font-black text-3xl uppercase mb-4">When to use Refs?</h2>
              <p className="text-lg leading-relaxed mb-4">
                <strong>Refs</strong> are for values that persist across renders but <em>don't</em> trigger a re-render. 
                Think of them as "secret" variables that React doesn't watch for UI updates.
              </p>
              <ul className="space-y-2 text-lg">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  Managing focus, text selection, or media playback.
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  Triggering imperative animations.
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">→</span>
                  Storing values that don't impact the visual output.
                </li>
              </ul>
            </div>

            <div className="bg-black text-white p-6 border-2 border-black">
              <h3 className="font-bold uppercase mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" /> Real-World Example
              </h3>
              <p className="font-mono text-sm leading-relaxed">
                A form input needs state to control its value. But measuring the input height for animation? Use a ref. State = UI change. Ref = internal tracking.
              </p>
            </div>
            
            <div className="flex justify-end">
              <button 
                onClick={() => setActiveTab("practice")}
                className="bg-black text-white px-8 py-4 font-bold uppercase hover:bg-primary transition-colors flex items-center gap-2 shadow-pop"
              >
                Start Challenge <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Middle/Right: Practice Arena */}
        {activeTab === "practice" && (
          <div className="flex-1 bg-muted/30 flex flex-col transition-all duration-300 relative">
            <div className="flex-1 p-4 flex flex-col gap-4">
              {/* Challenge Prompt */}
              <div className="bg-white border-2 border-black p-4 shadow-pop-sm">
                <h3 className="font-bold uppercase text-sm mb-2 flex items-center gap-2">
                  <Code2 className="w-4 h-4" /> Challenge
                </h3>
                <p className="text-sm">
                  Modify the code below to use a `useRef` to track how many times the component has rendered, without triggering an infinite loop.
                </p>
              </div>

              {/* Code Editor Mock */}
              <div className="flex-1 bg-[#1e1e1e] border-2 border-black shadow-pop overflow-hidden flex flex-col font-mono text-sm relative">
                <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-black text-white">
                  <span className="text-xs opacity-70">App.tsx</span>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>
                <textarea 
                  className="flex-1 w-full h-full bg-[#1e1e1e] text-gray-300 p-4 resize-none focus:outline-none"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                />
                
                {/* Floating Actions */}
                <div className="absolute bottom-6 right-6 flex gap-3">
                  <button 
                    onClick={() => setShowHint(!showHint)}
                    className={cn(
                      "px-4 py-2 font-bold uppercase text-xs border-2 flex items-center gap-2 transition-all",
                      showHint 
                        ? "bg-yellow-500 text-black border-black" 
                        : "bg-[#2d2d2d] text-white border-transparent hover:border-white"
                    )}
                  >
                    <Lightbulb className="w-4 h-4" />
                    Hint
                  </button>
                  <button 
                    onClick={handleCheck}
                    className="px-6 py-2 bg-primary text-white font-bold uppercase tracking-wider text-xs border-2 border-transparent hover:border-white shadow-lg flex items-center gap-2 transition-all hover:-translate-y-1"
                  >
                    {feedback === "running" ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>Run</span>
                  </button>
                </div>
              </div>

              {/* Hint Display */}
              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-yellow-50 border-2 border-yellow-500 p-4 text-sm space-y-2"
                  >
                    <div className="font-bold text-yellow-900 uppercase flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" /> Hint
                    </div>
                    <p className="text-yellow-900">
                      Use `const renderCount = useRef(0)` to create a ref. Increment it in a `useEffect` with an empty dependency array so it runs once after each render.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Feedback Overlay */}
            <AnimatePresence>
              {feedback === "success" && (
                <motion.div 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  className="absolute bottom-0 left-0 right-0 bg-green-100 border-t-4 border-green-500 p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-30"
                >
                  <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-500 text-white rounded-full">
                        <Check className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-display font-black text-xl text-green-900 uppercase">Excellent!</h4>
                        <p className="text-green-800 font-medium">You correctly separated side-effects from render logic. Next: explain what you learned.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Teach-Back Tab */}
        {activeTab === "teach-back" && (
          <div className="flex-1 bg-white flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 lg:p-8 flex flex-col gap-6">
              <div className="space-y-4">
                <h2 className="font-display font-black text-3xl uppercase">Explain What You Learned</h2>
                <p className="text-lg text-muted-foreground">
                  The best way to solidify learning is to explain it back. Write a 1–2 sentence explanation of when to use refs vs. state. Be concise and clear.
                </p>
              </div>

              {/* Input Area */}
              <div className="flex-1 flex flex-col gap-3">
                <label className="text-sm font-bold uppercase text-muted-foreground">Your Explanation</label>
                <textarea
                  value={teachBackText}
                  onChange={(e) => setTeachBackText(e.target.value)}
                  placeholder="E.g., State triggers re-renders when the UI needs to update. Refs persist without re-rendering, useful for direct DOM access or tracking non-visual values..."
                  className="flex-1 p-4 border-2 border-black font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div className="text-xs text-muted-foreground">
                  {teachBackText.length} characters
                </div>
              </div>

              {/* Examples */}
              <div className="bg-muted p-4 border-2 border-black/10 space-y-3">
                <h3 className="font-bold uppercase text-sm">Common Patterns</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>State:</strong> Form input value, toggle state, counter</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Refs:</strong> Input focus, video playback, animation frame IDs</span>
                  </li>
                </ul>
              </div>

              {/* Submit */}
              <div className="flex gap-3">
                <button 
                  onClick={handleSubmitTeachBack}
                  disabled={!teachBackText.trim()}
                  className={cn(
                    "flex-1 px-6 py-4 font-bold text-lg uppercase border-2 border-black shadow-pop flex items-center justify-center gap-2 transition-all",
                    teachBackText.trim()
                      ? "bg-primary text-white hover:shadow-pop-hover"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  )}
                >
                  <Send className="w-5 h-5" />
                  Submit Explanation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
