import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

export default function CTASection() {
  const scrollToForm = () => {
    document.getElementById("builder-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white" data-testid="cta-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Land Your Dream Job?</h2>
        <p className="text-xl mb-8 text-primary-foreground/90">
          Join over 100,000 professionals who've transformed their careers with our AI resume builder
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
            data-testid="cta-start-building"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Start Building Your Resume
          </Button>
          <p className="text-sm text-primary-foreground/80">No credit card required • 3 free edits</p>
        </div>
      </div>
    </section>
  );
}
