import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Crown } from "lucide-react";
import { Link } from "wouter";

export default function TemplatesSection() {
  const { data: templates, isLoading } = useQuery<any[]>({
    queryKey: ["/api/templates"],
  });

  if (isLoading) {
    return (
      <section id="templates" className="py-20 bg-muted/30" data-testid="templates-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Professional Resume Templates</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Choose from our collection of ATS-friendly, professionally designed templates</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-card rounded-xl border border-border">
                  <div className="w-full h-48 bg-muted rounded-t-xl" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-8 bg-muted rounded mt-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="templates" className="py-20 bg-muted/30" data-testid="templates-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Professional Resume Templates</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Choose from our collection of ATS-friendly, professionally designed templates</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {(templates || []).map((template: any) => (
            <Card
              key={template.id}
              className="shadow-lg border border-border overflow-hidden hover:shadow-xl transition-all duration-200"
              data-testid={`template-card-${template.id}`}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={template.previewImage}
                  alt={`${template.name} Resume Template`}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{template.name}</h3>
                  <Badge variant={template.isPremium ? "default" : "secondary"}>
                    {template.isPremium ? "PREMIUM" : "FREE"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                <Button
                  variant={template.isPremium ? "outline" : "default"}
                  className="w-full"
                  data-testid={`button-use-template-${template.id}`}
                >
                  {template.isPremium ? "Preview Template" : "Use Template"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground mb-4">Want access to all premium templates?</p>
          <Link href="/pricing">
            <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 text-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl" data-testid="button-unlock-templates">
              <Crown className="w-5 h-5 mr-2" />
              Unlock All Templates - $9.99/month
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
