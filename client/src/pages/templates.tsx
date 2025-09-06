import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Crown, Eye } from "lucide-react";
import { Link } from "wouter";

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const { data: templates, isLoading, error } = useQuery<any[]>({
    queryKey: ["/api/templates"],
  });

  const categories = ["all", "professional", "creative", "executive", "minimalist"];

  const filteredTemplates = (templates || []).filter((template: any) =>
    selectedCategory === "all" || template.category === selectedCategory
  );

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Templates</h1>
            <p className="text-destructive">Failed to load templates. Please try again later.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20" data-testid="templates-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Professional Resume Templates</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose from our collection of ATS-friendly, professionally designed templates to make your resume stand out
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="capitalize"
                data-testid={`filter-${category}`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Templates Grid */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-card rounded-xl border border-border">
                    <div className="w-full h-64 bg-muted rounded-t-xl" />
                    <div className="p-4 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                      <div className="h-8 bg-muted rounded mt-3" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {filteredTemplates?.map((template: any) => (
                <Card
                  key={template.id}
                  className="shadow-lg border border-border overflow-hidden hover:shadow-xl transition-all duration-200"
                  data-testid={`template-card-${template.id}`}
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={template.previewImage}
                      alt={`${template.name} Resume Template`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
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
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        data-testid={`button-preview-${template.id}`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                      <Button
                        variant={template.isPremium ? "default" : "default"}
                        size="sm"
                        className="flex-1"
                        data-testid={`button-use-${template.id}`}
                      >
                        {template.isPremium ? "Upgrade" : "Use"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-br from-primary/5 to-secondary/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Need All Templates?</h2>
            <p className="text-muted-foreground mb-6">
              Unlock access to all 35+ premium templates with unlimited downloads and AI generations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button variant="outline" size="lg" data-testid="button-try-free">
                  Try Free Template
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600" data-testid="button-get-premium">
                  <Crown className="w-5 h-5 mr-2" />
                  Get Premium Access
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
