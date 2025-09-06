import { 
  users, 
  resumes, 
  templates,
  type User, 
  type InsertUser,
  type Resume,
  type InsertResume,
  type Template,
  type InsertTemplate
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;
  
  // Resume operations
  getResume(id: string): Promise<Resume | undefined>;
  getUserResumes(userId: string): Promise<Resume[]>;
  createResume(resume: InsertResume): Promise<Resume>;
  updateResume(id: string, updates: Partial<Resume>): Promise<Resume>;
  deleteResume(id: string): Promise<boolean>;
  
  // Template operations
  getTemplates(): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  createTemplate(template: InsertTemplate): Promise<Template>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private resumes: Map<string, Resume>;
  private templates: Map<string, Template>;

  constructor() {
    this.users = new Map();
    this.resumes = new Map();
    this.templates = new Map();
    
    // Initialize default templates
    this.initializeDefaultTemplates();
  }

  private initializeDefaultTemplates() {
    const defaultTemplates: Template[] = [
      {
        id: "modern-professional",
        name: "Modern Professional",
        category: "professional",
        isPremium: false,
        previewImage: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=500",
        description: "Clean, professional layout perfect for corporate roles",
        createdAt: new Date(),
      },
      {
        id: "creative-designer",
        name: "Creative Designer",
        category: "creative",
        isPremium: true,
        previewImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500",
        description: "Stand out with this creative template for design roles",
        createdAt: new Date(),
      },
      {
        id: "executive-elite",
        name: "Executive Elite",
        category: "executive",
        isPremium: true,
        previewImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=500",
        description: "Sophisticated template for senior leadership roles",
        createdAt: new Date(),
      },
      {
        id: "minimalist-pro",
        name: "Minimalist Pro",
        category: "minimalist",
        isPremium: true,
        previewImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500",
        description: "Clean, minimalist design for modern professionals",
        createdAt: new Date(),
      }
    ];

    defaultTemplates.forEach(template => {
      this.templates.set(template.id, template);
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      email: insertUser.email || null,
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      profileImageUrl: insertUser.profileImageUrl || null,
      stripeCustomerId: insertUser.stripeCustomerId || null,
      stripeSubscriptionId: insertUser.stripeSubscriptionId || null,
      subscriptionStatus: insertUser.subscriptionStatus || "free",
      freeEditsUsed: insertUser.freeEditsUsed || 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const existingUser = this.users.get(id);
    if (!existingUser) {
      throw new Error("User not found");
    }
    
    const updatedUser = {
      ...existingUser,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Resume operations
  async getResume(id: string): Promise<Resume | undefined> {
    return this.resumes.get(id);
  }

  async getUserResumes(userId: string): Promise<Resume[]> {
    return Array.from(this.resumes.values()).filter(resume => resume.userId === userId);
  }

  async createResume(insertResume: InsertResume): Promise<Resume> {
    const id = randomUUID();
    const resume: Resume = {
      ...insertResume,
      id,
      userId: insertResume.userId || null,
      generatedContent: insertResume.generatedContent || null,
      templateId: insertResume.templateId || "modern-professional",
      isPublic: insertResume.isPublic || false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.resumes.set(id, resume);
    return resume;
  }

  async updateResume(id: string, updates: Partial<Resume>): Promise<Resume> {
    const existingResume = this.resumes.get(id);
    if (!existingResume) {
      throw new Error("Resume not found");
    }
    
    const updatedResume = {
      ...existingResume,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.resumes.set(id, updatedResume);
    return updatedResume;
  }

  async deleteResume(id: string): Promise<boolean> {
    return this.resumes.delete(id);
  }

  // Template operations
  async getTemplates(): Promise<Template[]> {
    return Array.from(this.templates.values());
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    return this.templates.get(id);
  }

  async createTemplate(insertTemplate: InsertTemplate): Promise<Template> {
    const template: Template = {
      ...insertTemplate,
      description: insertTemplate.description || null,
      isPremium: insertTemplate.isPremium || false,
      previewImage: insertTemplate.previewImage || null,
      createdAt: new Date(),
    };
    this.templates.set(template.id, template);
    return template;
  }
}

export const storage = new MemStorage();
