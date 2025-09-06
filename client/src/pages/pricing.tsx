import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Star } from "lucide-react";
import { Link } from "wouter";

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "Forever free",
    description: "Perfect for trying out our AI resume builder",
    features: [
      "1 Basic resume template",
      "AI content generation",
      "PDF download",
      "3 free edits",
      "Basic customer support"
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline" as const,
    popular: false,
    href: "/"
  },
  {
    name: "Premium",
    price: "$9.99",
    period: "per month",
    description: "Everything you need for a successful job search",
    features: [
      "All 35+ premium templates",
      "Unlimited AI generations",
      "Cover letter generator",
      "Resume analytics & scoring",
      "ATS optimization checker",
      "Multiple export formats",
      "Priority support",
      "Resume tracking",
      "Cancel anytime"
    ],
    buttonText: "Start 7-Day Free Trial",
    buttonVariant: "default" as const,
    popular: true,
    href: "/checkout"
  },
  {
    name: "One-Time",
    price: "$4.99",
    period: "Single purchase",
    description: "Perfect for one-time template access",
    features: [
      "1 Premium template of choice",
      "AI content generation",
      "PDF download",
      "Lifetime access to template",
      "Basic customer support"
    ],
    buttonText: "Buy Single Template",
    buttonVariant: "outline" as const,
    popular: false,
    href: "/checkout"
  }
];

const faqs = [
  {
    question: "How does the AI resume generation work?",
    answer: "Our AI analyzes your input and uses advanced language models to create professional, ATS-optimized content tailored to your industry and experience level."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your Premium subscription at any time. You'll continue to have access to premium features until the end of your billing period."
  },
  {
    question: "Are the templates ATS-friendly?",
    answer: "Absolutely! All our templates are designed to pass Applicant Tracking Systems while maintaining a professional, attractive appearance."
  },
  {
    question: "What formats can I download my resume in?",
    answer: "Premium users can download resumes in PDF, Word (.docx), and create shareable online versions with tracking analytics."
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer a 30-day money-back guarantee for all Premium subscriptions. If you're not satisfied, we'll provide a full refund."
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/10" data-testid="pricing-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Choose the perfect plan for your career goals. Start free, upgrade when you need more.
          </p>
          
          {/* Trust indicators */}
          <div className="flex items-center justify-center space-x-8 mb-8 flex-wrap gap-4">
            <div className="flex items-center">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">4.8/5 from 25,000+ users</span>
            </div>
            <div className="text-sm text-muted-foreground">
              30-day money-back guarantee
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20" data-testid="pricing-plans">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={plan.name}
                className={`shadow-lg border relative ${
                  plan.popular
                    ? "bg-gradient-to-br from-primary to-primary/80 text-white border-primary transform scale-105"
                    : "bg-card border-border"
                }`}
                data-testid={`pricing-plan-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-yellow-400 text-yellow-900 px-4 py-1">
                      <Crown className="w-4 h-4 mr-1" />
                      MOST POPULAR
                    </Badge>
                  </div>
                )}
                
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? "text-white" : "text-foreground"}`}>
                      {plan.name}
                    </h3>
                    <div className={`text-4xl font-bold mb-2 ${plan.popular ? "text-white" : "text-foreground"}`}>
                      {plan.price}
                    </div>
                    <p className={`text-sm ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {plan.period}
                    </p>
                    <p className={`text-sm mt-2 ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${plan.popular ? "text-green-300" : "text-green-500"}`} />
                        <span className={`text-sm ${plan.popular ? "text-white" : "text-foreground"}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={plan.href}>
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-white text-primary hover:bg-gray-100"
                          : plan.buttonVariant === "outline"
                          ? "border-2 border-primary text-primary hover:bg-primary hover:text-white"
                          : "bg-primary text-white hover:bg-primary/90"
                      }`}
                      data-testid={`button-select-${plan.name.toLowerCase()}`}
                    >
                      {plan.buttonText}
                    </Button>
                  </Link>
                  
                  {plan.popular && (
                    <p className="text-center text-xs text-primary-foreground/60 mt-2">
                      No credit card required for trial
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30" data-testid="pricing-faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Everything you need to know about our pricing and features</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="shadow-sm border border-border" data-testid={`faq-item-${index}`}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white" data-testid="pricing-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Build Your Perfect Resume?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands of successful job seekers who've landed their dream jobs with our AI resume builder
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8" data-testid="cta-try-free">
                Try Free Now
              </Button>
            </Link>
            <Link href="/checkout">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8" data-testid="cta-get-premium">
                Get Premium
              </Button>
            </Link>
          </div>
          <p className="text-sm text-primary-foreground/60 mt-4">
            No credit card required to start • 30-day money-back guarantee
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
