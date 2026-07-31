export type Language = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type ActiveTab = 'home' | 'dashboard' | 'workspace' | 'projects' | 'admin' | 'settings';

export interface ImageMetadata {
  name: string;
  size: number; // in bytes
  type: string;
  width: number;
  height: number;
  aspectRatio: string;
  dpi?: number;
  colorSpace?: string;
  lastModified?: number;
  url?: string;
}

export interface AnalysisReport {
  qualityScore: number; // 0-100
  imageCategory: 'portrait' | 'landscape' | 'product' | 'document' | 'anime' | 'artwork' | 'architecture' | 'food' | 'general';
  metrics: {
    blur: 'low' | 'medium' | 'high';
    noise: 'low' | 'medium' | 'high';
    resolution: 'low' | 'standard' | 'hd' | 'ultra_hd';
    lighting: 'underexposed' | 'good' | 'overexposed';
    sharpnessScore: number;
    colorVibrancyScore: number;
  };
  detectedObjects: Array<{ name: string; confidence: number; labelAr?: string }>;
  detectedFaces: number;
  detectedProblems: Array<{
    id: string;
    titleEn: string;
    titleAr: string;
    severity: 'low' | 'medium' | 'high';
    fixToolId: string;
  }>;
  recommendedTools: string[]; // Tool IDs
  summaryEn: string;
  summaryAr: string;
}

export type ToolCategory = 'restoration' | 'removal' | 'generation' | 'text_docs' | 'style_avatar' | 'ecommerce';

export interface AITool {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  category: ToolCategory;
  iconName: string;
  badge?: string;
  isPopular?: boolean;
  supportedTypes?: string[];
  optionsSchema?: Array<{
    id: string;
    labelEn: string;
    labelAr: string;
    type: 'select' | 'slider' | 'toggle' | 'text' | 'color';
    defaultValue: any;
    choices?: Array<{ value: string; labelEn: string; labelAr: string }>;
    min?: number;
    max?: number;
    step?: number;
  }>;
}

export interface ProjectItem {
  id: string;
  title: string;
  createdAt: string;
  originalUrl: string;
  processedUrl: string;
  category: string;
  toolUsed: string;
  resolution: string;
  fileSize: string;
  isFavorite: boolean;
  isTrash?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'Free' | 'Pro' | 'Business' | 'Enterprise';
  creditsRemaining: number;
  maxCredits: number;
  storageUsedBytes: number;
  maxStorageBytes: number;
  apiKey?: string;
  role: 'user' | 'admin';
}

export interface AdminStats {
  totalUsers: number;
  activeProSubscriptions: number;
  totalImagesProcessed: number;
  storageUsedGB: number;
  monthlyRevenueUSD: number;
  apiSuccessRatePercent: number;
  modelPerformance: Array<{ model: string; avgLatencyMs: number; requestsCount: number }>;
}
