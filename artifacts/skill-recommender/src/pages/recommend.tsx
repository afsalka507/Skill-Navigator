import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useGetRecommendations, RecommendationResponse } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CircularProgress } from "@/components/ui/circular-progress";
import { 
  Loader2, Sparkles, BookOpen, Code, Award, Target, Layout, ChevronDown, ChevronUp
} from "lucide-react";

const recommendSchema = z.object({
  skills: z.string().min(2, "Please enter at least one skill"),
  languages: z.string().min(2, "Please enter at least one language"),
  certifications: z.string().optional(),
  interest: z.string().min(2, "Please specify your interests"),
  subject: z.string().min(2, "Please specify your background subject"),
});

type RecommendFormData = z.infer<typeof recommendSchema>;

export default function RecommendPage() {
  const [results, setResults] = useState<RecommendationResponse | null>(null);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const recommendMutation = useGetRecommendations({
    mutation: {
      onSuccess: (data) => setResults(data),
      onError: (err) => console.error(err)
    }
  });

  const { register, handleSubmit, formState: { errors } } = useForm<RecommendFormData>({
    resolver: zodResolver(recommendSchema),
    defaultValues: {
      skills: "",
      languages: "",
      certifications: "",
      interest: "",
      subject: ""
    }
  });

  const onSubmit = (data: RecommendFormData) => {
    recommendMutation.mutate({ data });
    // Scroll to results will happen naturally if we hide form or just scroll down
  };

  const toggleExpand = (rank: number) => {
    setExpandedCard(expandedCard === rank ? null : rank);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4">Your Career <span className="text-primary">Compass</span></h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Fill in your current profile details. Our TF-IDF machine learning model will compare your profile against thousands of successful industry paths to find your perfect match.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <div className={`lg:col-span-${results ? '5' : '8 lg:col-start-3'} transition-all duration-500`}>
            <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-primary" />
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Target className="w-4 h-4 text-primary" /> Current Skills</Label>
                  <Textarea 
                    placeholder="e.g. Data Analysis, Machine Learning, UI Design..."
                    className="resize-none bg-secondary/50 border-white/10 focus-visible:ring-primary/50 min-h-[80px]"
                    {...register("skills")}
                  />
                  {errors.skills && <p className="text-xs text-destructive">{errors.skills.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Code className="w-4 h-4 text-primary" /> Programming Languages</Label>
                  <Input 
                    placeholder="e.g. Python, JavaScript, SQL..."
                    className="bg-secondary/50 border-white/10 focus-visible:ring-primary/50"
                    {...register("languages")}
                  />
                  {errors.languages && <p className="text-xs text-destructive">{errors.languages.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Layout className="w-4 h-4 text-primary" /> Subject Background</Label>
                  <Input 
                    placeholder="e.g. Computer Science, Business, Graphic Design..."
                    className="bg-secondary/50 border-white/10 focus-visible:ring-primary/50"
                    {...register("subject")}
                  />
                  {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary" /> Areas of Interest</Label>
                  <Input 
                    placeholder="e.g. Artificial Intelligence, Web Development..."
                    className="bg-secondary/50 border-white/10 focus-visible:ring-primary/50"
                    {...register("interest")}
                  />
                  {errors.interest && <p className="text-xs text-destructive">{errors.interest.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Award className="w-4 h-4 text-primary" /> Certifications (Optional)</Label>
                  <Input 
                    placeholder="e.g. AWS Cloud Practitioner..."
                    className="bg-secondary/50 border-white/10 focus-visible:ring-primary/50"
                    {...register("certifications")}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 mt-4 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40"
                  disabled={recommendMutation.isPending}
                >
                  {recommendMutation.isPending ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing Profile...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Get My Recommendations</>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Results Column */}
          <AnimatePresence>
            {results && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-display font-bold">Top Recommendations</h2>
                  <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                    Analyzed {results.totalMatched} similar profiles
                  </span>
                </div>

                {results.recommendations.map((rec, index) => (
                  <motion.div 
                    key={rec.rank}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                    className={`bg-card border ${rec.rank === 1 ? 'border-primary/50 shadow-[0_0_30px_-10px_rgba(139,92,246,0.3)]' : 'border-white/5'} rounded-2xl overflow-hidden`}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold mb-3 ${rec.rank === 1 ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                            #{rec.rank} Match
                          </div>
                          <h3 className="text-xl font-bold text-foreground mb-1">{rec.recommendedSkill}</h3>
                          <p className="text-sm text-muted-foreground">{rec.explanation}</p>
                        </div>
                        <div className="shrink-0 flex justify-end">
                          <CircularProgress 
                            value={rec.similarityScore * 100} 
                            size={60} 
                            strokeWidth={5} 
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                        <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary/40 border border-white/5">
                          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground font-medium mb-0.5">Recommended Course</p>
                            <p className="text-sm font-semibold text-foreground leading-tight">{rec.recommendedCourse}</p>
                          </div>
                        </div>
                        
                        {rec.recommendedCertification !== "None" && rec.recommendedCertification !== "N/A" && (
                          <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary/40 border border-white/5">
                            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                              <Award className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground font-medium mb-0.5">Recommended Cert</p>
                              <p className="text-sm font-semibold text-foreground leading-tight">{rec.recommendedCertification}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Expandable Matched Profile details */}
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <button 
                          onClick={() => toggleExpand(rec.rank)}
                          className="flex items-center justify-between w-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>View profile match details</span>
                          {expandedCard === rec.rank ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        
                        <AnimatePresence>
                          {expandedCard === rec.rank && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                                <div>
                                  <span className="block text-xs text-muted-foreground mb-1">Matched Skills</span>
                                  <span className="text-foreground">{rec.matchedProfile.skills || "N/A"}</span>
                                </div>
                                <div>
                                  <span className="block text-xs text-muted-foreground mb-1">Matched Interest</span>
                                  <span className="text-foreground">{rec.matchedProfile.interest || "N/A"}</span>
                                </div>
                                <div>
                                  <span className="block text-xs text-muted-foreground mb-1">Matched Languages</span>
                                  <span className="text-foreground">{rec.matchedProfile.languages || "N/A"}</span>
                                </div>
                                <div>
                                  <span className="block text-xs text-muted-foreground mb-1">Matched Subject</span>
                                  <span className="text-foreground">{rec.matchedProfile.subject || "N/A"}</span>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
