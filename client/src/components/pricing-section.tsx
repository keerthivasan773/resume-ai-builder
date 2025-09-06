import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Link } from "wouter";

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "Forever free",
    features: [
      "1 Basic resume template",
      "AI content generation",
      "PDF download",
      "3 free edits"
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline" as const,
    popular: false
  },
  {
    name: "Premium",
    price: "$9.99",
    period: "per month",
    features: [
      "All 35+ premium templates",
      "Unlimited AI generations",
      "Cover letter generator",
      "Resume analytics",
      "Priority support"
    ],
    buttonText: "Start Premium Trial",
    buttonVariant: "default" as const,
    popular: true
  },
  {
    name: "One-Time",
    price: "$4.99",
    period: "Single template",
    features: [
      "1 Premium template",
      "AI content generation",
      "PDF download",
      "Lifetime access"
    ],
    buttonText: "Buy Template",
    buttonVariant: "outline" as const,
    popular: false
  }
];

export default function PricingSection() {
  const scrollToForm = () => {
    document.getElementById("builder-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-20 bg-muted/30" data-testid="pricing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg">Choose the plan that works best for you</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`shadow-lg border ${
                plan.popular
                  ? "bg-gradient-to-br from-primary to-primary/80 text-white border-primary"
                  : "bg-card border-border"
              } relative`}
              data-testid={`pricing-card-${index}`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-yellow-400 text-yellow-900">POPULAR</Badge>
                </div>
              )}
              
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className={`text-xl font-semibold mb-2 ${plan.popular ? "text-white" : "text-foreground"}`}>
                    {plan.name}
                  </h3>
                  <div className={`text-3xl font-bold mb-1 ${plan.popular ? "text-white" : "text-foreground"}`}>
                    {plan.price}
                  </div>
                  <p className={plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}>
                    {plan.period}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className={`w-4 h-4 mr-3 ${plan.popular ? "text-green-300" : "text-green-500"}`} />
                      <span className={plan.popular ? "text-white" : "text-foreground"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.popular ? "secondary" : plan.buttonVariant}
                  className={`w-full ${
                    plan.popular
                      ? "bg-white text-primary hover:bg-gray-100"
                      : ""
                  }`}
                  onClick={plan.name === "Free" ? scrollToForm : undefined}
                  data-testid={`button-select-plan-${index}`}
                >
                  {plan.name === "Premium" ? (
                    <Link href="/checkout" className="w-full">
                      {plan.buttonText}
                    </Link>
                  ) : (
                    plan.buttonText
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
