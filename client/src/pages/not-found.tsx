import { Link } from "wouter";
import { AlertCircle, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md">
        <div className="bg-black text-white p-8 border-2 border-black mx-auto w-fit shadow-pop">
          <AlertCircle className="w-12 h-12 mx-auto" />
        </div>

        <div>
          <h1 className="font-display font-black text-7xl uppercase mb-2 tracking-tighter">404</h1>
          <p className="text-2xl font-bold">Page Not Found</p>
        </div>

        <p className="text-lg text-muted-foreground">
          The skill you're looking for doesn't exist in our system. Check your URL and try again.
        </p>

        <Link href="/">
          <button className="w-full px-8 py-4 bg-black text-white font-bold text-xl uppercase border-2 border-black shadow-pop hover:bg-primary hover:border-primary transition-colors flex items-center justify-center gap-3">
            Return Home <ArrowRight className="w-5 h-5" />
          </button>
        </Link>

        <div className="pt-8 border-t-2 border-black/10">
          <p className="text-sm text-muted-foreground font-mono">Error Code: SKILL_NOT_FOUND</p>
        </div>
      </div>
    </div>
  );
}
