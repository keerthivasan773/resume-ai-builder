import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { resumeFormSchema, type ResumeFormData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { User, Briefcase, Code, TrendingUp, GraduationCap, Wand2, Eye } from "lucide-react";

interface ResumeBuilderFormProps {
  onGenerate: (content: { resume: string; coverLetter: string }) => void;
  isGenerating: boolean;
  setIsGenerating: (loading: boolean) => void;
}

export default function ResumeBuilderForm({
  onGenerate,
  isGenerating,
  setIsGenerating,
}: ResumeBuilderFormProps) {
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ResumeFormData>({
    resolver: zodResolver(resumeFormSchema),
    defaultValues: {
      fullName: "",
      jobTitle: "",
      skills: "",
      workExperience: "",
      education: "",
    },
  });

  const onSubmit = async (data: ResumeFormData) => {
    setIsGenerating(true);
    
    try {
      const response = await apiRequest("POST", "/api/generate-resume", data);
      const result = await response.json();

      if (result.success && result.data) {
        onGenerate(result.data);
        toast({
          title: "Resume Generated Successfully!",
          description: "Your professional resume and cover letter are ready.",
        });
        
        // Scroll to results
        setTimeout(() => {
          document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
        }, 500);
      } else {
        throw new Error(result.message || "Failed to generate resume");
      }
    } catch (error) {
      console.error("Resume generation error:", error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="builder-form" className="py-20 bg-background" data-testid="resume-builder-form">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Build Your Professional Resume</h2>
          <p className="text-muted-foreground text-lg">Fill in your details and let our AI create a compelling resume for you</p>
        </div>

        <Card className="shadow-lg border border-border">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" data-testid="resume-form">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fullName" className="flex items-center text-sm font-medium text-foreground mb-2">
                    <User className="w-4 h-4 mr-2 text-primary" />
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    className="w-full"
                    {...register("fullName")}
                    data-testid="input-fullname"
                  />
                  {errors.fullName && (
                    <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="jobTitle" className="flex items-center text-sm font-medium text-foreground mb-2">
                    <Briefcase className="w-4 h-4 mr-2 text-primary" />
                    Job Title *
                  </Label>
                  <Input
                    id="jobTitle"
                    placeholder="Senior Software Engineer"
                    className="w-full"
                    {...register("jobTitle")}
                    data-testid="input-jobtitle"
                  />
                  {errors.jobTitle && (
                    <p className="text-destructive text-sm mt-1">{errors.jobTitle.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="skills" className="flex items-center text-sm font-medium text-foreground mb-2">
                  <Code className="w-4 h-4 mr-2 text-primary" />
                  Skills (comma-separated) *
                </Label>
                <Textarea
                  id="skills"
                  placeholder="JavaScript, React, Node.js, Python, SQL, AWS, Git"
                  rows={3}
                  className="w-full resize-none"
                  {...register("skills")}
                  data-testid="textarea-skills"
                />
                {errors.skills && (
                  <p className="text-destructive text-sm mt-1">{errors.skills.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="workExperience" className="flex items-center text-sm font-medium text-foreground mb-2">
                  <TrendingUp className="w-4 h-4 mr-2 text-primary" />
                  Work Experience *
                </Label>
                <Textarea
                  id="workExperience"
                  placeholder="Senior Software Engineer at TechCorp (2020-2023)&#10;- Led a team of 5 developers in building scalable web applications&#10;- Improved system performance by 40% through optimization&#10;- Implemented CI/CD pipelines reducing deployment time by 60%"
                  rows={5}
                  className="w-full resize-none"
                  {...register("workExperience")}
                  data-testid="textarea-workexperience"
                />
                {errors.workExperience && (
                  <p className="text-destructive text-sm mt-1">{errors.workExperience.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="education" className="flex items-center text-sm font-medium text-foreground mb-2">
                  <GraduationCap className="w-4 h-4 mr-2 text-primary" />
                  Education *
                </Label>
                <Textarea
                  id="education"
                  placeholder="Bachelor of Science in Computer Science&#10;Stanford University (2016-2020)&#10;GPA: 3.8/4.0"
                  rows={3}
                  className="w-full resize-none"
                  {...register("education")}
                  data-testid="textarea-education"
                />
                {errors.education && (
                  <p className="text-destructive text-sm mt-1">{errors.education.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  type="submit"
                  disabled={isGenerating}
                  className="flex-1 bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50"
                  data-testid="button-generate"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5 mr-2" />
                      Generate Resume & Cover Letter
                    </>
                  )}
                </Button>
                
                <Button
                  type="button"
                  variant="secondary"
                  className="px-6 py-4 text-lg font-semibold"
                  data-testid="button-preview"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Preview
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
