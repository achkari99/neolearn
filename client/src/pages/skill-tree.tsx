import Layout from "@/components/layout";
import { SKILL_TREE, SkillNode } from "@/lib/data";
import { motion } from "framer-motion";
import { Lock, Star, Check } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function SkillTree() {
  // Simple canvas implementation for connecting lines
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <Layout>
      <div className="h-[80vh] relative bg-white border-2 border-black overflow-hidden shadow-pop bg-dot-pattern">
        <div className="absolute top-4 left-4 bg-white border-2 border-black p-4 z-10 shadow-sm">
          <h1 className="font-display font-black text-2xl uppercase">Skill Matrix</h1>
          <p className="text-sm text-muted-foreground font-mono">Zoomable • Interactive</p>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
            {/* Render Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
               {SKILL_TREE.map(node => (
                 node.connections.map(targetId => {
                   const target = SKILL_TREE.find(n => n.id === targetId);
                   if (!target) return null;
                   // Adjust coordinates for center of the container roughly
                   // In a real app, use a library like React Flow
                   return (
                     <line 
                       key={`${node.id}-${targetId}`}
                       x1={node.x + 50} 
                       y1={node.y + 50} 
                       x2={target.x + 50} 
                       y2={target.y + 50} 
                       stroke="black" 
                       strokeWidth="2" 
                       strokeDasharray={node.status === "locked" ? "5,5" : "0"}
                     />
                   );
                 })
               ))}
            </svg>

            {/* Render Nodes */}
            <div className="relative w-[600px] h-[400px]">
              {SKILL_TREE.map((node) => (
                <motion.div
                  key={node.id}
                  className="absolute"
                  style={{ left: node.x, top: node.y }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                >
                  <div className={`
                    w-24 h-24 flex flex-col items-center justify-center p-2 text-center border-2 border-black cursor-pointer transition-colors
                    ${node.status === 'mastered' ? 'bg-secondary' : node.status === 'unlocked' ? 'bg-white hover:bg-primary hover:text-white' : 'bg-gray-200 opacity-80'}
                    ${node.status !== 'locked' ? 'shadow-pop' : ''}
                  `}>
                    {node.status === 'mastered' && <Star className="w-6 h-6 mb-1 fill-black" />}
                    {node.status === 'locked' && <Lock className="w-6 h-6 mb-1" />}
                    <span className="font-bold text-xs uppercase leading-tight">{node.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
        </div>
        
        {/* Controls */}
        <div className="absolute bottom-4 right-4 flex gap-2">
           <button className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center font-bold hover:bg-gray-100">+</button>
           <button className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center font-bold hover:bg-gray-100">-</button>
        </div>
      </div>
    </Layout>
  );
}
