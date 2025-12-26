import Layout from "@/components/layout";
import { Link } from "wouter";
import Hero from "@/components/hero";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b-2 border-black p-4 flex justify-between items-center bg-white sticky top-0 z-50">
         <div className="font-display font-black text-2xl tracking-tighter">
            NEO<span className="text-primary">LEARN</span>
         </div>
         <div className="flex gap-4">
           <Link href="/login">
             <button className="font-bold text-sm uppercase px-4 py-2 hover:underline decoration-2">Login</button>
           </Link>
           <Link href="/dashboard">
             <button className="bg-black text-white font-bold text-sm uppercase px-6 py-2 border-2 border-black hover:bg-primary hover:border-primary transition-colors">
               Get Started
             </button>
           </Link>
         </div>
      </nav>
      
      <Hero />
      
      <section className="py-24 bg-secondary border-b-2 border-black relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
           <h2 className="font-display font-black text-4xl md:text-6xl mb-12 uppercase">
             The Learning Stack
           </h2>
           
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Active Recall", desc: "No passive watching. You build to learn." },
                { title: "Spaced Repetition", desc: "Algorithms decide when you review." },
                { title: "Production Grade", desc: "Real tools. Real environments. Real code." }
              ].map((item, i) => (
                <div key={i} className="bg-white border-2 border-black p-8 shadow-pop hover:shadow-pop-hover transition-all">
                   <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold text-xl mb-6 mx-auto">
                     {i + 1}
                   </div>
                   <h3 className="font-black text-2xl uppercase mb-4">{item.title}</h3>
                   <p className="font-medium text-lg">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
      
      <footer className="bg-black text-white py-12">
         <div className="container mx-auto px-4 flex justify-between items-end">
           <div>
             <div className="font-display font-black text-4xl tracking-tighter mb-4">
                NEO<span className="text-primary">LEARN</span>
             </div>
             <p className="text-gray-400 max-w-sm">
               The anti-tutorial platform for engineers who want to build serious software.
             </p>
           </div>
           <div className="text-right">
             <div className="font-mono text-sm text-gray-500">© 2024 NeoLearn Inc.</div>
           </div>
         </div>
      </footer>
    </div>
  );
}
