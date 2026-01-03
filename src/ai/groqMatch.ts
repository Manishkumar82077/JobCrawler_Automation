import Groq from "groq-sdk";
import 'dotenv/config';
import { CandidateProfile, RawJob, JobIntelligence } from '../types';
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function analyzeJob(profile: any, job: any) {
    const prompt = `
    ACT AS A TECHNICAL RECRUITER.
    
    CANDIDATE DATA: ${JSON.stringify(profile)}
    JOB POSTING: ${JSON.stringify(job)}

    INSTRUCTIONS:
    1. Compare the Job Posting against the Candidate's "Technical DNA" (Languages, Architecture, Systems).
    2. Use the "Scoring Logic" weights: Tech Stack (40%), Industry Relevance (30%), DSA/Problem Solving (20%).
    3. Look for "Operational Impact" keywords in the job (e.g., optimization, latency, security, scale).
    4. Categorize "role_level" correctly based on the job description requirements.

    Return ONLY valid JSON:
    {
      "match_score": number (0-100),
      "matched_skills": string[],
      "missing_skills": string[],
      "role_level": "intern" | "fresher" | "junior" | "mid" | "senior" | "lead" | "unknown",
      "location": string,
      "remote": boolean,
      "tech_stack": string[],
      "summary": string (Max 2 sentences),
      "reasoning": string (Why this score was given based on impact metrics),
      "apply_recommendation": "Strong Match" | "Good Match" | "Low Match"
    }`;

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
              { 
                role: "system", 
                content: "You are a professional technical headhunter. You respond only in JSON." 
              },
              { role: "user", content: prompt }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.1, // Lower temperature = more consistent scoring
            response_format: { type: "json_object" },
        });

        const result = JSON.parse(chatCompletion.choices[0].message.content || "{}");
        
        // Log the AI's reasoning to the terminal for debugging
        if (result.match_score >= profile.scoring_logic.min_score_threshold) {
          console.log(`🤖 AI Reasoning: ${result.reasoning}`);
        }
        
        return result;
    } catch (error) {
        console.error("AI Error:", error);
        return null;
    }
}