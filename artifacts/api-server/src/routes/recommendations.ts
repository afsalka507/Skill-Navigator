// Recommendation routes
// Uses the TF-IDF ML recommender engine to find similar profiles

import { Router, type IRouter } from "express";
import { recommender } from "../lib/recommender.js";
import { z } from "zod";

const router: IRouter = Router();

// Input validation schema
const recommendationSchema = z.object({
  skills: z.string().min(1, "Please enter at least one skill"),
  languages: z.string().min(1, "Please enter at least one programming language"),
  certifications: z.string().optional().default("none"),
  interest: z.string().min(1, "Please enter your areas of interest"),
  subject: z.string().min(1, "Please enter your subject background"),
});

// POST /api/recommendations
router.post("/", async (req, res) => {
  try {
    const result = recommendationSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: "Validation error",
        message: result.error.issues[0]?.message || "Invalid input",
      });
      return;
    }

    const input = result.data;

    // Get top 3 recommendations using TF-IDF cosine similarity
    const recommendations = recommender.recommend(
      {
        skills: input.skills,
        languages: input.languages,
        certifications: input.certifications,
        interest: input.interest,
        subject: input.subject,
      },
      3
    );

    res.json({
      recommendations,
      inputProfile: input,
      totalMatched: recommendations.length,
    });
  } catch (err) {
    req.log.error({ err }, "Recommendation error");
    res.status(500).json({
      error: "Internal server error",
      message: "An error occurred while generating recommendations.",
    });
  }
});

// GET /api/recommendations/dataset-stats
router.get("/dataset-stats", (_req, res) => {
  try {
    const stats = recommender.getStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({
      error: "Internal server error",
      message: "Failed to get dataset stats.",
    });
  }
});

export default router;
