export enum ConversionStyle {
  STANDARD = 'Standard',
  BLOG_POST = 'Blog Post',
  DOCUMENTATION = 'Technical Documentation',
  SUMMARY = 'Summary',
  TABLES = 'Structured Tables',
  EMAIL = 'Email Format',
  TWEET_THREAD = 'Twitter/X Thread'
}

export type InputMode = 'text' | 'url';

export interface ConversionState {
  isLoading: boolean;
  error: string | null;
  markdown: string;
}

export interface HistoryItem {
  id: string;
  originalText: string;
  markdown: string;
  style: ConversionStyle;
  timestamp: number;
}