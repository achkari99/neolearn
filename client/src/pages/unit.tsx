import { useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, Check, Code2, Play, RefreshCw, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function UnitPage() {
  const [match, params] = useRoute("/unit/:id");
  const [activeTab, setActiveTab] = useState<"learn" | "practice">("learn");
  const [code, setCode] = useState(`function Counter() {
  const [count, setCount] = React.useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Mock checking code
  const handleCheck = () => {
    setFeedback("running");
    setTimeout(() => {
      setFeedback("success");
    }, 1500);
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
          activeTab === "practice" ? "hidden lg:block lg:w-1/3 lg:flex-none" : "w-full"
        )}>
          <div className="max-w-2xl mx-auto prose prose-lg prose-headings:font-display prose-headings:font-bold prose-p:font-medium">
            <h2>When to use State?</h2>
            <p>
              In React, <strong>state</strong> triggers a re-render. If you need the UI to update when data changes, use state.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
              <p className="m-0 text-blue-900 font-bold">
                Key Rule: If it's on screen, it's likely state.
              </p>
            </div>
            <h3>When to use Refs?</h3>
            <p>
              <strong>Refs</strong> are for values that persist across renders but <em>don't</em> trigger a re-render. 
              Think of them as "secret" variables that React doesn't watch for UI updates.
            </p>
            <ul>
              <li>Managing focus, text selection, or media playback.</li>
              <li>Triggering imperative animations.</li>
              <li>Storing values that don't impact the visual output.</li>
            </ul>
            
            <div className="mt-12 flex justify-end">
              <button 
                onClick={() => setActiveTab("practice")}
                className="bg-black text-white px-6 py-3 font-bold uppercase hover:bg-primary transition-colors flex items-center gap-2 shadow-pop"
              >
                Start Practice <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Practice Arena */}
        <div className={cn(
          "flex-1 bg-muted/30 flex flex-col transition-all duration-300 relative",
          activeTab === "learn" ? "hidden lg:flex" : "flex"
        )}>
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
             <div className="flex-1 bg-[#1e1e1e] border-2 border-black rounded-sm shadow-pop overflow-hidden flex flex-col font-mono text-sm relative">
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
                    onClick={() => setCode(code)} // Reset mock
                    className="p-3 bg-[#2d2d2d] text-white border-2 border-transparent hover:border-white transition-all rounded-full"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={handleCheck}
                    className="px-6 py-3 bg-primary text-white font-bold uppercase tracking-wider border-2 border-transparent hover:border-white shadow-lg flex items-center gap-2 transition-all hover:-translate-y-1"
                  >
                    {feedback === "running" ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                    <span>Run Code</span>
                  </button>
                </div>
             </div>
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
                        <p className="text-green-800 font-medium">You correctly separated side-effects from render logic.</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <button className="px-6 py-3 bg-white border-2 border-green-800 text-green-900 font-bold uppercase hover:bg-green-50 transition-colors">
                        Review
                      </button>
                      <button className="px-6 py-3 bg-green-600 text-white font-bold uppercase hover:bg-green-700 transition-colors shadow-pop-sm border-2 border-green-900">
                        Next Unit
                      </button>
                    </div>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
