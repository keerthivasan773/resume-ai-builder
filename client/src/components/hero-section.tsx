import { Button } from "@/components/ui/button";
import { Star, CheckCircle, Play } from "lucide-react";
import { AdSenseLandingBanner } from "./adsense-banner";

export default function HeroSection() {
  const scrollToForm = () => {
    document.getElementById("builder-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-gradient-to-br from-primary/5 to-secondary/10 pt-20 pb-16" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
            Create Professional Resumes with{" "}
            <span className="text-gradient">AI Power</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Get hired 2x faster with our AI-powered resume builder. Create ATS-friendly resumes and cover letters in minutes with professional templates and intelligent suggestions.
          </p>

          {/* Trust Signals */}
          <div className="flex items-center justify-center space-x-8 mb-8 flex-wrap gap-4">
            <div className="flex items-center">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">4.8/5 from 25,000+ users</span>
            </div>
            <div className="text-sm text-muted-foreground flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
              Trusted by 100,000+ professionals
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              onClick={scrollToForm}
              size="lg"
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl button-glow animate-pulse-slow"
              data-testid="start-building-button"
            >
              <i className="fas fa-magic mr-2"></i>
              Start Building Free
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border border-border text-foreground px-8 py-4 text-lg font-semibold hover:bg-secondary/50 transition-all duration-200"
              data-testid="watch-demo-button"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Companies that hired our users */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">Our users have been hired by:</p>
            <div className="flex justify-center items-center space-x-8 opacity-70 flex-wrap gap-4">
              <div className="text-2xl font-bold text-muted-foreground">Google</div>
              <div className="text-2xl font-bold text-muted-foreground">Microsoft</div>
              <div className="text-2xl font-bold text-muted-foreground">Amazon</div>
              <div className="text-2xl font-bold text-muted-foreground">Apple</div>
              <div className="text-2xl font-bold text-muted-foreground">Meta</div>
            </div>
          </div>

          {/* AdSense Banner */}
          <div className="mt-12">
            <AdSenseLandingBanner />
          </div>
        </div>
      </div>
    </section>
  );
}
