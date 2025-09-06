import { apiRequest } from "./queryClient";
import type { ResumeFormData } from "@shared/schema";

export interface AIGenerationResponse {
  success: boolean;
  data?: {
    resume: string;
    coverLetter: string;
    generatedAt: string;
  };
  message?: string;
}

export async function generateResumeContent(formData: ResumeFormData): Promise<AIGenerationResponse> {
  try {
    const response = await apiRequest("POST", "/api/generate-resume", formData);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error("AI service error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to generate content"
    };
  }
}

export async function optimizeResumeContent(
  content: string,
  jobDescription?: string
): Promise<AIGenerationResponse> {
  try {
    const response = await apiRequest("POST", "/api/optimize-resume", {
      content,
      jobDescription
    });
    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Resume optimization error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to optimize resume"
    };
  }
}

export async function generateCoverLetterForJob(
  resumeData: ResumeFormData,
  jobDescription: string,
  companyName: string
): Promise<AIGenerationResponse> {
  try {
    const response = await apiRequest("POST", "/api/generate-cover-letter", {
      ...resumeData,
      jobDescription,
      companyName
    });
    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Cover letter generation error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to generate cover letter"
    };
  }
}

export function parseResumeContent(aiResponse: string): { resume: string; coverLetter: string } {
  try {
    // Try to parse JSON response
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        resume: parsed.resume || aiResponse,
        coverLetter: parsed.coverLetter || generateFallbackCoverLetter()
      };
    }
    
    // Fallback: split on keywords
    const sections = aiResponse.split(/(?:COVER LETTER|Cover Letter)/i);
    return {
      resume: sections[0]?.trim() || aiResponse,
      coverLetter: sections[1]?.trim() || generateFallbackCoverLetter()
    };
  } catch (error) {
    console.error("Error parsing resume content:", error);
    return {
      resume: aiResponse,
      coverLetter: generateFallbackCoverLetter()
    };
  }
}

function generateFallbackCoverLetter(): string {
  return `Dear Hiring Manager,

I am writing to express my strong interest in the position at your company. With my diverse background and proven track record of success, I am excited about the opportunity to contribute to your team.

My experience has equipped me with valuable skills that align well with your requirements. I am passionate about delivering high-quality results and would welcome the opportunity to discuss how my background can contribute to your organization's continued success.

I look forward to hearing from you.

Sincerely,
[Your Name]`;
}
