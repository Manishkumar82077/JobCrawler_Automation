import { scrapeJobs } from './scrapers/genericScraper';
import { analyzeJob } from './ai/groqMatch';
import { saveToSheets } from './lib/sheets';
import { isDuplicate } from './lib/dedupe';

// Import Types
import { 
  SourceConfig, 
  CandidateProfile, 
  RawJob, 
  JobIntelligence, 
  FinalJobRecord 
} from './types';

// Import JSON Data
import profileData from './profile.json';
import sourcesData from './sources.json';

// Type assertions to satisfy TypeScript strict mode
const profile = profileData as CandidateProfile;
const sources = sourcesData as SourceConfig;

/**
 * Main orchestration logic for the job discovery pipeline.
 */
export async function runAgent(): Promise<void> {
  console.log(`[${new Date().toISOString()}] 🚀 Starting Pipeline Run...`);

  for (const url of sources.urls) {
    try {
      console.log(`🌐 Scraping: ${url}`);
      const rawJobs: RawJob[] = await scrapeJobs(url);

      for (const job of rawJobs) {
        // 1. Skip if already processed
        if (isDuplicate(job.link)) {
          console.log(`⏭️  Skipping duplicate: ${job.title}`);
          continue;
        }

        // 2. Perform AI Intelligence Analysis
        const intel: JobIntelligence | null = await analyzeJob(profile, job);

        if (!intel) {
          console.warn(`⚠️ Could not analyze job: ${job.title}`);
          continue;
        }

        // 3. Filter based on score threshold from profile
        if (intel && intel.match_score >= profile.scoring_logic.min_score_threshold){
    const finalRecord: FinalJobRecord = {
        ...job,
        ...intel,
        processed_at: new Date().toISOString()
    };

    await saveToSheets(finalRecord); // <--- ENSURE THIS LINE IS HERE
    console.log(`✅ MATCH FOUND (${intel.match_score}%): ${job.title}`);
} else {
          console.log(`📉 Low Relevance (${intel.match_score}%): ${job.title}`);
        }
      }
    } catch (error) {
      console.error(`❌ Error processing source ${url}:`, error);
    }
  }
  
  console.log(`[${new Date().toISOString()}] ✨ Pipeline Run Complete.`);
}