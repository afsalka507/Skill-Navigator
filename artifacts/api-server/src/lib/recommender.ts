// ML Recommendation Engine using TF-IDF and Cosine Similarity
// This module implements the core machine learning logic for skill recommendations

import { dataset, DatasetRow } from "./dataset.js";

// TF-IDF Vectorizer
// Builds a vocabulary from all documents and computes TF-IDF weights

interface TfIdfVector {
  [term: string]: number;
}

// Tokenize and clean a text string
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

// Combine all input features into one text (same approach as Python TF-IDF)
function combineFeatures(row: {
  skills: string;
  languages: string;
  certifications: string;
  interest: string;
  subject: string;
}): string {
  return [
    row.skills,
    row.languages,
    row.certifications,
    row.interest,
    row.subject,
  ]
    .join(" ")
    .toLowerCase();
}

// Compute term frequency for a document
function computeTF(tokens: string[]): { [term: string]: number } {
  const tf: { [term: string]: number } = {};
  for (const token of tokens) {
    tf[token] = (tf[token] || 0) + 1;
  }
  // Normalize by document length
  const total = tokens.length;
  for (const term in tf) {
    tf[term] = tf[term] / total;
  }
  return tf;
}

// Build IDF from all documents
function buildIDF(documents: string[][]): { [term: string]: number } {
  const df: { [term: string]: number } = {};
  const N = documents.length;

  for (const doc of documents) {
    const uniqueTerms = new Set(doc);
    for (const term of uniqueTerms) {
      df[term] = (df[term] || 0) + 1;
    }
  }

  const idf: { [term: string]: number } = {};
  for (const term in df) {
    // Smooth IDF: log((1 + N) / (1 + df)) + 1
    idf[term] = Math.log((1 + N) / (1 + df[term])) + 1;
  }
  return idf;
}

// Compute TF-IDF vector for a document given IDF
function computeTfIdf(
  tokens: string[],
  idf: { [term: string]: number }
): TfIdfVector {
  const tf = computeTF(tokens);
  const tfidf: TfIdfVector = {};
  for (const term in tf) {
    if (idf[term] !== undefined) {
      tfidf[term] = tf[term] * idf[term];
    }
  }
  return tfidf;
}

// Cosine similarity between two TF-IDF vectors
function cosineSimilarity(vecA: TfIdfVector, vecB: TfIdfVector): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  // Dot product
  for (const term in vecA) {
    if (vecB[term]) {
      dotProduct += vecA[term] * vecB[term];
    }
    normA += vecA[term] * vecA[term];
  }

  for (const term in vecB) {
    normB += vecB[term] * vecB[term];
  }

  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (normA * normB);
}

// Build the TF-IDF model from the dataset at startup
class TfIdfRecommender {
  private idf: { [term: string]: number };
  private datasetVectors: TfIdfVector[];
  private tokenizedDocs: string[][];

  constructor() {
    // Tokenize all dataset documents
    this.tokenizedDocs = dataset.map((row) =>
      tokenize(combineFeatures(row))
    );

    // Build IDF from all documents
    this.idf = buildIDF(this.tokenizedDocs);

    // Pre-compute TF-IDF vectors for all dataset rows
    this.datasetVectors = this.tokenizedDocs.map((tokens) =>
      computeTfIdf(tokens, this.idf)
    );
  }

  // Get top-k recommendations for an input profile
  recommend(
    input: {
      skills: string;
      languages: string;
      certifications: string;
      interest: string;
      subject: string;
    },
    topK: number = 3
  ): RecommendationResult[] {
    // Vectorize the input query
    const inputText = combineFeatures(input);
    const inputTokens = tokenize(inputText);
    const inputVector = computeTfIdf(inputTokens, this.idf);

    // Compute cosine similarity against all dataset rows
    const scores = this.datasetVectors.map((vec, idx) => ({
      index: idx,
      score: cosineSimilarity(inputVector, vec),
    }));

    // Sort by similarity score descending
    scores.sort((a, b) => b.score - a.score);

    // Return top-k results
    return scores.slice(0, topK).map((item, rank) => {
      const row = dataset[item.index];
      const percentage = (item.score * 100).toFixed(1);

      // Generate explanation based on matching terms
      const explanation = this.generateExplanation(inputTokens, row, item.score);

      return {
        rank: rank + 1,
        recommendedSkill: row.recommended_skill,
        recommendedCourse: row.recommended_course,
        recommendedCertification: row.recommended_certification,
        similarityScore: item.score,
        similarityPercentage: `${percentage}%`,
        explanation,
        matchedProfile: {
          skills: row.skills,
          languages: row.languages,
          certifications: row.certifications,
          interest: row.interest,
          subject: row.subject,
        },
      };
    });
  }

  // Generate a human-readable explanation for the recommendation
  private generateExplanation(
    inputTokens: string[],
    matchedRow: DatasetRow,
    score: number
  ): string {
    const inputSet = new Set(inputTokens);
    const matchedTokens = tokenize(combineFeatures(matchedRow));
    const matchedSet = new Set(matchedTokens);

    // Find common terms
    const commonTerms = [...inputSet].filter((t) => matchedSet.has(t));

    const topCommon = commonTerms.slice(0, 4).join(", ");
    const scoreLevel =
      score > 0.7
        ? "highly similar"
        : score > 0.4
        ? "moderately similar"
        : "partially similar";

    if (topCommon) {
      return `This recommendation is based on a ${scoreLevel} profile match. Your background in ${topCommon} aligns well with this learning path. The recommended skill "${matchedRow.recommended_skill}" will complement and advance your existing expertise.`;
    }

    return `Based on your overall profile analysis, this ${scoreLevel} match suggests "${matchedRow.recommended_skill}" as a valuable next step to advance your career goals.`;
  }

  // Get dataset statistics
  getStats() {
    const allSkills = new Set<string>();
    const allCourses = new Set<string>();
    const allCertifications = new Set<string>();
    const skillFreq: { [key: string]: number } = {};
    const interestFreq: { [key: string]: number } = {};

    for (const row of dataset) {
      allCourses.add(row.recommended_course);
      allCertifications.add(row.recommended_certification);

      for (const s of row.skills.split(",").map((x) => x.trim())) {
        allSkills.add(s);
        skillFreq[s] = (skillFreq[s] || 0) + 1;
      }

      for (const i of row.interest.split(",").map((x) => x.trim())) {
        interestFreq[i] = (interestFreq[i] || 0) + 1;
      }
    }

    const topSkills = Object.entries(skillFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([s]) => s);

    const topInterests = Object.entries(interestFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([i]) => i);

    return {
      totalProfiles: dataset.length,
      uniqueSkills: allSkills.size,
      uniqueCourses: allCourses.size,
      uniqueCertifications: allCertifications.size,
      topSkills,
      topInterests,
    };
  }
}

export interface RecommendationResult {
  rank: number;
  recommendedSkill: string;
  recommendedCourse: string;
  recommendedCertification: string;
  similarityScore: number;
  similarityPercentage: string;
  explanation: string;
  matchedProfile: {
    skills: string;
    languages: string;
    certifications: string;
    interest: string;
    subject: string;
  };
}

// Singleton instance
export const recommender = new TfIdfRecommender();
