import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, CreditCard, Shield, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const [selectedPlan, setSelectedPlan] = useState("premium");
  const { toast } = useToast();

  const plans = {
    premium: {
      name: "Premium",
      price: 9.99,
      period: "month",
      features: [
        "All 35+ premium templates",
        "Unlimited AI generations",
        "Cover letter generator",
        "Resume analytics & scoring",
        "Priority support"
      ]
    },
    oneTime: {
      name: "Single Template",
      price: 4.99,
      period: "one-time",
      features: [
        "1 Premium template",
        "AI content generation",
        "PDF download",
        "Lifetime access"
      ]
    }
  };

  const handleCheckout = () => {
    toast({
      title: "Payment System Not Available",
      description: "Payment integration requires Stripe API keys. Please contact support to set up payments.",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20" data-testid="checkout-page">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/pricing">
            <Button variant="ghost" className="mb-6" data-testid="back-to-pricing">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Pricing
            </Button>
          </Link>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Complete Your Purchase</h1>
            <p className="text-muted-foreground text-lg">
              Choose your plan and start creating professional resumes today
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Plan Selection */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Select Plan</h2>
              
              {Object.entries(plans).map(([key, plan]) => (
                <Card
                  key={key}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedPlan === key
                      ? "ring-2 ring-primary border-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedPlan(key)}
                  data-testid={`plan-option-${key}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{plan.name}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-foreground">
                            ${plan.price}
                          </span>
                          <span className="text-muted-foreground">
                            /{plan.period}
                          </span>
                        </div>
                      </div>
                      {key === "premium" && (
                        <Badge>Most Popular</Badge>
                      )}
                    </div>
                    
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary & Payment */}
            <div className="space-y-6">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Order Summary</h2>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>{plans[selectedPlan as keyof typeof plans].name}</span>
                      <span className="font-semibold">
                        ${plans[selectedPlan as keyof typeof plans].price}
                      </span>
                    </div>
                    
                    {selectedPlan === "premium" && (
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>7-day free trial</span>
                        <span>$0.00</span>
                      </div>
                    )}
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total Due Today</span>
                    <span>
                      {selectedPlan === "premium" ? "$0.00" : `$${plans[selectedPlan as keyof typeof plans].price}`}
                    </span>
                  </div>
                  
                  {selectedPlan === "premium" && (
                    <p className="text-sm text-muted-foreground mt-2">
                      After 7 days: ${plans[selectedPlan as keyof typeof plans].price}/month
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Payment Form Placeholder */}
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Payment Method
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="p-4 border-2 border-dashed border-muted rounded-lg text-center">
                      <p className="text-muted-foreground mb-2">
                        Payment integration not configured
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Stripe payment system requires API keys to be set up
                      </p>
                    </div>
                    
                    <Button
                      onClick={handleCheckout}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="lg"
                      data-testid="complete-purchase"
                    >
                      Complete Purchase
                    </Button>
                    
                    {selectedPlan === "premium" && (
                      <p className="text-xs text-muted-foreground text-center">
                        Start your 7-day free trial. Cancel anytime.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Security Badge */}
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Secure SSL encrypted payment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
