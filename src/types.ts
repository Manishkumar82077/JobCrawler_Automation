export interface CandidateProfile {
  user_identity: {
    name: string;
    role_title: string;
    specialization: string;
    experience_level: string;
    location: {
      current: string;
      preferences: string[];
      willing_to_relocate: boolean;
    };
  };
  scoring_logic: {
    min_score_threshold: number;
    weight_factors: {
      tech_stack_match: number;
      industry_relevance: number;
      problem_solving_dsa: number;
      location_match: number;
    };
  };
  technical_dna: {
    core_languages: string[];
    frontend_architecture: string[];
    backend_systems: string[];
    databases_storage: string[];
    devops_tools: string[];
    third_party_integrations: string[];
  };
  operational_impact: {
    latency_reduction: string;
    security_improvement: string;
    search_optimization: string;
    automation_efficiency: string;
  };
  problem_solving_stats: {
    leetcode_username: string;
    total_solved: number;
    leetcode_count: number;
    global_rank: number;
    certifications: string[];
  };
  ideal_job_profile: {
    target_titles: string[];
    target_sectors: string[];
  };
}

export interface RawJob {
  title: string;
  company: string;
  description: string;
  link: string;
  source?: string;
}

export interface JobIntelligence {
  match_score: number;
  matched_skills: string[];
  missing_skills: string[];
  role_level: "intern" | "fresher" | "junior" | "mid" | "senior" | "lead" | "unknown";
  location: string;
  remote: boolean;
  tech_stack: string[];
  summary: string;
  reasoning: string;
  apply_recommendation: "Strong Match" | "Good Match" | "Low Match";
}

export interface FinalJobRecord extends RawJob, JobIntelligence {
  processed_at: string;
}

export interface SourceConfig {
  urls: string[];
}