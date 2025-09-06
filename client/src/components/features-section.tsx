import { Card, CardContent } from "@/components/ui/card";
import { Bot, Search, Palette, Clock, BarChart3, Download } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Content",
    description: "Our advanced AI analyzes your experience and creates compelling, industry-specific content that gets noticed by recruiters."
  },
  {
    icon: Search,
    title: "ATS-Optimized",
    description: "All templates are designed to pass Applicant Tracking Systems, ensuring your resume reaches human recruiters."
  },
  {
    icon: Palette,
    title: "35+ Professional Templates",
    description: "Choose from a wide variety of professionally designed templates for different industries and career levels."
  },
  {
    icon: Clock,
    title: "Build in 15 Minutes",
    description: "Complete your professional resume and cover letter in just 15 minutes with our guided process."
  },
  {
    icon: BarChart3,
    title: "Resume Scoring",
    description: "Get instant feedback on your resume's effectiveness with our AI-powered scoring system and improvement suggestions."
  },
  {
    icon: Download,
    title: "Multiple Export Formats",
    description: "Download your resume in PDF, Word, or create a shareable online version that tracks views and engagement."
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-background" data-testid="features-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Our AI Resume Builder?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Powerful features designed to help you land your dream job faster</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`shadow-lg border border-border card-hover animate-fade-in-up stagger-${index + 1}`}
              data-testid={`feature-card-${index}`}
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
