import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/50 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-bold text-lg text-foreground">
              Skill<span className="text-primary">Match</span>
            </span>
            <p className="text-sm text-muted-foreground">
              ML-Powered Career Path Intelligence
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              Developed by <span className="font-semibold text-foreground bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">AFSAL K A</span>
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors"><Github className="h-4 w-4" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-4 w-4" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
