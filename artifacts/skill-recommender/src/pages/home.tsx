import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Brain, Code, Award, Zap } from "lucide-react";
import { useGetDatasetStats } from "@workspace/api-client-react";

export default function Home() {
  const { data: stats, isLoading } = useGetDatasetStats();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-white/5 text-sm font-medium text-primary mb-8 shadow-inner">
              <SparklesIcon className="w-4 h-4" />
              <span>Machine Learning Powered Guidance</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
              Discover Your Next <br />
              <span className="text-gradient">Career Milestone</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Skill Recommendation System analyzes your unique profile using advanced TF-IDF vectorization and Cosine Similarity to recommend the perfect skills, courses, and certifications to elevate your career.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/recommend"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)] hover:shadow-[0_0_60px_-15px_rgba(139,92,246,0.8)] hover:-translate-y-1 transition-all duration-300"
              >
                Get Recommendations <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trained on Rich Industry Data</h2>
            <p className="text-muted-foreground">Our model continuously learns from a comprehensive dataset of professional profiles.</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" /></div>
          ) : stats ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Profiles Analyzed", value: stats.totalProfiles, icon: Brain, color: "text-blue-400" },
                { label: "Unique Skills", value: stats.uniqueSkills, icon: Zap, color: "text-purple-400" },
                { label: "Courses Indexed", value: stats.uniqueCourses, icon: Code, color: "text-pink-400" },
                { label: "Certifications", value: stats.uniqueCertifications, icon: Award, color: "text-amber-400" },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group hover:bg-white/[0.03] transition-colors"
                >
                  <div className={`p-4 rounded-2xl bg-secondary mb-4 group-hover:scale-110 transition-transform duration-300 ${stat.color}`}>
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-4xl font-display font-bold text-foreground mb-2">{stat.value}+</h3>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Credit Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-2xl text-muted-foreground mb-6">Conceptualized and Developed by</h2>
          <div className="inline-block p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            <div className="px-10 py-6 bg-background rounded-2xl">
              <h3 className="text-4xl font-display font-bold text-foreground tracking-widest">AFSAL K A</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
