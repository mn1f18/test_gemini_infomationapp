export interface TrendTopic {
  id: string;
  topic: string;
  growth: string; // e.g. "+15%"
  sentiment: 'Positive' | 'Neutral' | 'Negative' | 'Volatile';
  summary: string;
  relatedNewsId?: string; // Link to a news item
  volume: number; // 1-100 scale
}

export interface LeaderboardItem {
  rank: number;
  name: string;
  provider: string;
  type: 'Proprietary' | 'Open Source';
  metrics: {
    mmlu: number; // Knowledge
    gsm8k: number; // Math
    contextWindow: string; // e.g. "128K"
    priceInput: number; // $ per 1M tokens
    priceOutput: number; // $ per 1M tokens
  };
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  source: string;
  publishDate: string;
  imageUrl: string;
  category: string;
  tags: string[];
  impactFactors: string[];
  importance: 'High' | 'Medium' | 'Low';
  url?: string;
}

export type TabView = 'trends' | 'leaderboard' | 'news';
