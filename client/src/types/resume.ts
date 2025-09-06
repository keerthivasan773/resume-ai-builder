export interface ResumeData {
  id: string;
  title: string;
  fullName: string;
  jobTitle: string;
  skills: string;
  workExperience: string;
  education: string;
  generatedContent?: {
    resume: string;
    coverLetter: string;
    generatedAt: string;
  };
  templateId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateData {
  id: string;
  name: string;
  category: 'professional' | 'creative' | 'executive' | 'minimalist';
  isPremium: boolean;
  previewImage: string;
  description: string;
}

export interface UserSubscription {
  status: 'free' | 'premium' | 'canceled';
  freeEditsUsed: number;
  maxFreeEdits: number;
  subscriptionId?: string;
  customerId?: string;
}

export interface ResumeMetrics {
  views: number;
  downloads: number;
  atsScore: number;
  lastViewed?: Date;
}

export type ExportFormat = 'pdf' | 'docx' | 'txt' | 'online';

export interface ExportOptions {
  format: ExportFormat;
  templateId: string;
  includeAnalytics?: boolean;
}
