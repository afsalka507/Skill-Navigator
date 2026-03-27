import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Brain, Code, Award, Zap, CheckCircle2, Sparkles, Target, Network } from "lucide-react";
import { useGetDatasetStats } from "@workspace/api-client-react";

function SlideWrapper({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`h-[calc(100vh-4rem)] snap-start relative overflow-hidden flex flex-col justify-center ${className}`}>
      {children}
    </section>
  );
}

export default function Home() {
  const { data: stats, isLoading } = useGetDatasetStats();

  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-scroll snap-y snap-mandatory scroll-smooth">

      {/* ── SLIDE 1: HERO ── */}
      <SlideWrapper>
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[140px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/15 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 right-1/4 w-[30%] h-[30%] bg-pink-500/10 rounded-full blur-[100px]" />
          {/* Floating orbs */}
          <motion.div
            animate={{ y: [-12, 12, -12], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-20 w-20 h-20 rounded-full bg-gradient-to-br from-primary/40 to-blue-500/30 blur-sm hidden lg:block"
          />
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-32 left-16 w-14 h-14 rounded-full bg-gradient-to-br from-pink-500/30 to-primary/20 blur-sm hidden lg:block"
          />
        </div>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-white/10 text-sm font-medium text-primary mb-8">
              <Sparkles className="w-4 h-4" />
              Machine Learning Powered Career Guidance
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-[1.05]">
              Discover Your <br />
              <span className="text-gradient">Career Path</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Powered by <strong className="text-foreground">TF-IDF vectorization</strong> & cosine similarity — your profile, analyzed intelligently to surface the exact skills and certifications you need.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/recommend"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base shadow-[0_0_50px_-10px_rgba(139,92,246,0.7)] hover:shadow-[0_0_70px_-10px_rgba(139,92,246,0.9)] hover:-translate-y-1 transition-all duration-300"
              >
                Get My Recommendations <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#how-it-works"
                onClick={e => { e.preventDefault(); document.getElementById("slide-how")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20 transition-all duration-300"
              >
                How it works ↓
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-muted-foreground/40 text-xs tracking-widest uppercase flex flex-col items-center gap-2">
            <span>Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/40 to-transparent" />
          </motion.div>
        </div>
      </SlideWrapper>

      {/* ── SLIDE 2: HOW IT WORKS ── */}
      <SlideWrapper id="slide-how" className="bg-card/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">The Process</p>
            <h2 className="text-4xl lg:text-5xl font-extrabold">How It <span className="text-gradient">Works</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {[
              {
                step: "01",
                icon: Target,
                title: "Submit Your Profile",
                desc: "Share your current skills, programming languages, subject background, interests, and certifications.",
                color: "from-blue-500/20 to-blue-600/10",
                border: "border-blue-500/20",
                iconColor: "text-blue-400",
              },
              {
                step: "02",
                icon: Network,
                title: "ML Analysis",
                desc: "Our TF-IDF engine vectorizes your profile and computes cosine similarity against 30+ curated professional paths.",
                color: "from-primary/20 to-purple-600/10",
                border: "border-primary/20",
                iconColor: "text-primary",
              },
              {
                step: "03",
                icon: Award,
                title: "Get Recommendations",
                desc: "Receive your top 3 skill matches with similarity scores, course recommendations, and certifications to pursue.",
                color: "from-pink-500/20 to-rose-600/10",
                border: "border-pink-500/20",
                iconColor: "text-pink-400",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative p-7 rounded-3xl bg-gradient-to-br ${item.color} border ${item.border} backdrop-blur-sm`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-2xl bg-secondary/60 ${item.iconColor}`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <span className="text-6xl font-extrabold text-white/5 select-none">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SlideWrapper>

      {/* ── SLIDE 3: STATS ── */}
      <SlideWrapper>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Dataset</p>
            <h2 className="text-4xl lg:text-5xl font-extrabold">Trained on <span className="text-gradient">Rich Industry Data</span></h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Our model learns from a curated dataset of real professional profiles across diverse tech domains.
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center"><div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" /></div>
          ) : stats ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {[
                { label: "Profiles Analyzed", value: stats.totalProfiles, icon: Brain, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
                { label: "Unique Skills", value: stats.uniqueSkills, icon: Zap, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
                { label: "Courses Indexed", value: stats.uniqueCourses, icon: Code, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20" },
                { label: "Certifications", value: stats.uniqueCertifications, icon: Award, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass-card p-6 lg:p-8 rounded-3xl border ${stat.bg} text-center group hover:-translate-y-1 transition-transform duration-300`}
                >
                  <div className={`inline-flex p-4 rounded-2xl ${stat.bg} mb-5 group-hover:scale-110 transition-transform duration-300 ${stat.color}`}>
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl lg:text-5xl font-display font-extrabold text-foreground mb-2">{stat.value}+</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          ) : null}
        </div>
      </SlideWrapper>

      {/* ── SLIDE 4: FEATURES ── */}
      <SlideWrapper className="bg-card/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-4xl lg:text-5xl font-extrabold">Why <span className="text-gradient">SkillMatch?</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "TF-IDF Vectorization", desc: "Industry-standard NLP technique converts your skill text into mathematical vectors for precise comparison." },
              { title: "Cosine Similarity Engine", desc: "Measures the angle between your profile vector and dataset profiles to find the closest career matches." },
              { title: "Top-3 Ranked Results", desc: "Get your best matches ranked by similarity score — complete with percentages and explanations." },
              { title: "Course Recommendations", desc: "Each match comes with a curated course recommendation to accelerate your learning journey." },
              { title: "Certification Guidance", desc: "Industry-recognized certifications are recommended to validate your new skills to employers." },
              { title: "Profile Match Details", desc: "Expand any result to see exactly which parts of your profile matched a successful career path." },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 p-5 rounded-2xl bg-secondary/30 border border-white/5 hover:border-primary/20 hover:bg-secondary/50 transition-all duration-300 group"
              >
                <div className="mt-0.5 shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1.5">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SlideWrapper>

      {/* ── SLIDE 5: DEVELOPER CREDIT ── */}
      <SlideWrapper>
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/10 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground text-sm uppercase tracking-widest mb-3">Conceptualized & Developed by</p>

            <div className="inline-block p-[2px] rounded-3xl bg-gradient-to-r from-blue-500 via-primary to-pink-500 mb-8 shadow-[0_0_60px_-20px_rgba(139,92,246,0.5)]">
              <div className="px-14 py-8 bg-background rounded-3xl">
                <h2 className="text-5xl lg:text-7xl font-display font-extrabold tracking-[0.2em] text-foreground">
                  AFSAL K A
                </h2>
              </div>
            </div>

            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-10">
              Building intelligent systems that translate human potential into actionable career direction.
            </p>

            <Link
              href="/recommend"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-[0_0_50px_-10px_rgba(139,92,246,0.6)] hover:shadow-[0_0_70px_-10px_rgba(139,92,246,0.9)] hover:-translate-y-1 transition-all duration-300"
            >
              Start Your Journey <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </SlideWrapper>

    </div>
  );
}
