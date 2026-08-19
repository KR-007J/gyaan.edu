export type ActiveTab = 
  | 'portfolio' 
  | 'quality-engine' 
  | 'cloud-ide' 
  | 'ai-mentor' 
  | 'leaderboard' 
  | 'recruiter-radar' 
  | 'benchmark-matrix' 
  | 'repl-terminal';

export interface StudentProfileData {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  title: string;
  institutionHierarchy: {
    country: string;
    state: string;
    university: string;
    institute: string;
    department: string;
    branch: string;
    semester: number;
    batch: number;
  };
  engineeringScore: number;
  nationalRank: number;
  instituteRank: number;
  skills: { name: string; level: number; category: string }[];
  scores: {
    codeQuality: number;
    complexityScore: number;
    testCoverage: number;
    securityAudit: number;
    openSourceImpact: number;
    researchRigor: number;
    mentorshipScore: number;
  };
  verifiableBadges: {
    id: string;
    title: string;
    issuer: string;
    issueDate: string;
    hash: string;
    verified: boolean;
    icon: string;
  }[];
  recentRepos: RepositoryData[];
  contributionHistory: { date: string; count: number }[];
  researchPapers: {
    title: string;
    conference: string;
    year: number;
    citations: number;
    doi: string;
    verified: boolean;
  }[];
}

export interface RepositoryData {
  id: string;
  name: string;
  slug: string;
  description: string;
  stars: number;
  forks: number;
  primaryLanguage: string;
  aiQualityScore: number;
  cyclomaticComplexity: number;
  testCoverage: number;
  securityIssues: number;
  aiEntropy: number; // 0.0 - 1.0 (Human vs AI ratio)
  plagiarismScore: number; // percentage
  architectureTags: string[];
  lastScanTime: string;
}

export interface AstNodeMetric {
  functionName: string;
  cyclomaticComplexity: number;
  linesOfCode: number;
  parameterCount: number;
  maintainabilityIndex: number;
  smell: string | null;
  refactorRecommendation: string | null;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  handle: string;
  avatar: string;
  institute: string;
  department: string;
  batch: number;
  engineeringScore: number;
  reposCount: number;
  verifiedBadgesCount: number;
  trend: 'up' | 'down' | 'same';
}

export interface RecruiterCandidate {
  id: string;
  name: string;
  avatar: string;
  university: string;
  department: string;
  gradYear: number;
  engineeringScore: number;
  topSkills: string[];
  hiringReadinessScore: number; // 0 - 100
  aiReadinessSummary: string;
  matchPercentage: number;
  verifiedStatus: 'INSTITUTE_VERIFIED' | 'SELF_SOVEREIGN' | 'PENDING';
  location: string;
}
