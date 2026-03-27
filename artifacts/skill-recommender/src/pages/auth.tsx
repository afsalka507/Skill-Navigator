import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, Brain, Sparkles, ArrowRight, Network, Target, Award } from "lucide-react";

const authSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type AuthFormData = z.infer<typeof authSchema>;

function MLIllustration() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center px-10 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0a2e] via-[#130d3d] to-[#0a1628]" />
      <div className="absolute top-0 left-0 w-[80%] h-[80%] bg-primary/20 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 right-0 w-[60%] h-[60%] bg-blue-500/15 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4" />

      {/* SVG Network graph illustration */}
      <div className="relative z-10 w-full max-w-xs mx-auto">
        <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl">
          {/* Connection lines */}
          <g opacity="0.35">
            <line x1="160" y1="140" x2="80" y2="70" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="160" y1="140" x2="240" y2="70" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="160" y1="140" x2="50" y2="170" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="160" y1="140" x2="270" y2="170" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="160" y1="140" x2="120" y2="230" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="160" y1="140" x2="200" y2="230" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="80" y1="70" x2="240" y2="70" stroke="#8B5CF6" strokeWidth="1" />
            <line x1="50" y1="170" x2="120" y2="230" stroke="#3B82F6" strokeWidth="1" />
            <line x1="270" y1="170" x2="200" y2="230" stroke="#EC4899" strokeWidth="1" />
          </g>

          {/* Outer nodes */}
          <motion.circle cx="80" cy="70" r="22" fill="#1e1b4b" stroke="#8B5CF6" strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, delay: 0 }} />
          <text x="80" y="75" textAnchor="middle" fontSize="10" fill="#a78bfa" fontFamily="sans-serif">Python</text>

          <motion.circle cx="240" cy="70" r="22" fill="#1e1b4b" stroke="#3B82F6" strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} />
          <text x="240" y="75" textAnchor="middle" fontSize="9" fill="#60a5fa" fontFamily="sans-serif">React</text>

          <motion.circle cx="50" cy="170" r="22" fill="#1e1b4b" stroke="#EC4899" strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, delay: 1 }} />
          <text x="50" y="175" textAnchor="middle" fontSize="8.5" fill="#f472b6" fontFamily="sans-serif">ML/AI</text>

          <motion.circle cx="270" cy="170" r="22" fill="#1e1b4b" stroke="#8B5CF6" strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, delay: 1.5 }} />
          <text x="270" y="175" textAnchor="middle" fontSize="9" fill="#a78bfa" fontFamily="sans-serif">Cloud</text>

          <motion.circle cx="120" cy="230" r="22" fill="#1e1b4b" stroke="#3B82F6" strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, delay: 2 }} />
          <text x="120" y="235" textAnchor="middle" fontSize="8.5" fill="#60a5fa" fontFamily="sans-serif">DevOps</text>

          <motion.circle cx="200" cy="230" r="22" fill="#1e1b4b" stroke="#EC4899" strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, delay: 2.5 }} />
          <text x="200" y="235" textAnchor="middle" fontSize="8" fill="#f472b6" fontFamily="sans-serif">Design</text>

          {/* Central brain node */}
          <circle cx="160" cy="140" r="38" fill="url(#centerGrad)" />
          <circle cx="160" cy="140" r="42" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" opacity="0.6" strokeDasharray="6 3" />

          <defs>
            <radialGradient id="centerGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4f46e5" />
            </radialGradient>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="320" y2="280" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="0.5" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>

          {/* Brain icon path simplified */}
          <text x="160" y="148" textAnchor="middle" fontSize="26" fill="white">🧠</text>
        </svg>
      </div>

      {/* Text content */}
      <div className="relative z-10 text-center mt-8">
        <h2 className="text-3xl font-display font-extrabold text-white mb-3 leading-tight">
          Your Skills,<br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Intelligently Mapped</span>
        </h2>
        <p className="text-white/50 text-sm leading-relaxed max-w-xs">
          Sign in to access your personalized ML-powered career recommendation engine.
        </p>
      </div>

      {/* Feature pills */}
      <div className="relative z-10 flex flex-wrap justify-center gap-2 mt-8">
        {[
          { icon: Network, label: "TF-IDF Engine" },
          { icon: Target, label: "Cosine Similarity" },
          { icon: Award, label: "Top-3 Matches" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs">
            <Icon className="w-3 h-3" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, isLoggingIn, isRegistering } = useAuth();

  const { register: registerField, handleSubmit, formState: { errors }, reset } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = (data: AuthFormData) => {
    if (isLogin) {
      login({ data });
    } else {
      register({ data });
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    reset();
  };

  const isLoading = isLoggingIn || isRegistering;

  return (
    <div className="min-h-screen flex overflow-hidden bg-background">

      {/* Left — Illustration Panel (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative">
        <MLIllustration />
      </div>

      {/* Right — Form Panel */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center relative px-6 py-10">
        {/* Subtle background glow */}
        <div className="absolute top-[-10%] right-[-20%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md relative z-10"
        >
          {/* Brand mark */}
          <div className="flex items-center gap-2 mb-10">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <Brain className="h-6 w-6" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">Skill<span className="text-primary">Match</span></span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-8">
                <h1 className="text-3xl lg:text-4xl font-display font-extrabold text-foreground mb-2">
                  {isLogin ? "Welcome back" : "Get started"}
                </h1>
                <p className="text-muted-foreground">
                  {isLogin
                    ? "Enter your credentials to access your personalized recommendations."
                    : "Create an account to unlock ML-powered career guidance."}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-foreground font-medium">Username</Label>
              <Input
                id="username"
                placeholder="johndoe"
                autoComplete="username"
                className="bg-secondary/50 border-white/10 h-12 rounded-xl focus-visible:ring-primary/50 text-foreground placeholder:text-muted-foreground/50"
                {...registerField("username")}
              />
              {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground font-medium">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete={isLogin ? "current-password" : "new-password"}
                className="bg-secondary/50 border-white/10 h-12 rounded-xl focus-visible:ring-primary/50 text-foreground placeholder:text-muted-foreground/50"
                {...registerField("password")}
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>

            <Button
              type="submit"
              className="w-full h-12 rounded-xl text-base font-bold shadow-lg shadow-primary/25 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-200 mt-2"
              disabled={isLoading}
            >
              {isLoading
                ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> {isLogin ? "Signing in..." : "Creating account..."}</>
                : <>{isLogin ? "Sign In" : "Create Account"} <ArrowRight className="ml-2 h-4 w-4" /></>
              }
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={toggleMode}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
              type="button"
            >
              {isLogin
                ? <>Don't have an account? <span className="font-semibold text-primary">Sign up</span></>
                : <>Already have an account? <span className="font-semibold text-primary">Sign in</span></>}
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-white/5">
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { icon: Sparkles, label: "ML Powered" },
                { icon: Target, label: "Personalized" },
                { icon: Award, label: "Career Certified" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/60 border border-white/5 text-muted-foreground text-xs">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
