import { Link, useLocation } from "wouter";
import { LayoutDashboard, Brain, Map, Trophy, User, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Brain, label: "Units", href: "/units" },
    { icon: Map, label: "Skill Tree", href: "/skills" },
    { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b-2 border-black bg-white z-50">
        <Link href="/">
          <span className="font-display font-bold text-2xl tracking-tighter">NEO<span className="text-primary">LEARN</span></span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 border-2 border-black shadow-pop-sm active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:relative inset-y-0 left-0 w-64 bg-white border-r-2 border-black z-40 transform transition-transform duration-300 md:translate-x-0 flex flex-col justify-between",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div>
          <div className="p-6 border-b-2 border-black hidden md:block">
            <Link href="/">
              <h1 className="font-display font-black text-3xl tracking-tighter cursor-pointer hover:text-primary transition-colors">
                NEO<span className="text-primary">LEARN</span>
              </h1>
            </Link>
          </div>
          
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    "flex items-center gap-3 px-4 py-3 border-2 border-transparent font-bold cursor-pointer transition-all",
                    isActive 
                      ? "bg-secondary border-black shadow-pop-sm" 
                      : "hover:bg-muted hover:border-black/10"
                  )}>
                    <item.icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-2")} />
                    <span className="uppercase tracking-tight">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t-2 border-black">
          <div className="flex items-center gap-3 px-4 py-3 border-2 border-black bg-black text-white cursor-pointer hover:bg-primary hover:border-primary transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-bold uppercase">Log Out</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto p-4 md:p-8 pb-24">
          {children}
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </div>
  );
}
