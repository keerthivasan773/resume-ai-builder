import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import ResumeBuilderForm from "@/components/resume-builder-form";
import ResultsDisplay from "@/components/results-display";
import FeaturesSection from "@/components/features-section";
import TemplatesSection from "@/components/templates-section";
import TestimonialsSection from "@/components/testimonials-section";
import PricingSection from "@/components/pricing-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import { useState } from "react";

export default function Home() {
  const [generatedContent, setGeneratedContent] = useState<{
    resume: string;
    coverLetter: string;
  } | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ResumeBuilderForm
        onGenerate={setGeneratedContent}
        isGenerating={isGenerating}
        setIsGenerating={setIsGenerating}
      />
      {generatedContent && (
        <ResultsDisplay
          resume={generatedContent.resume}
          coverLetter={generatedContent.coverLetter}
        />
      )}
      <FeaturesSection />
      <TemplatesSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}
