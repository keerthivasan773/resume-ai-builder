import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (location === "/") {
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${sectionId}`;
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-50" data-testid="header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" data-testid="logo-link">
              <h1 className="text-xl font-bold text-primary">
                <i className="fas fa-file-alt mr-2"></i>
                AI Resume Generator
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => scrollToSection("features")}
                className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-features"
              >
                Features
              </button>
              <Link
                href="/templates"
                className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-templates"
              >
                Templates
              </Link>
              <Link
                href="/pricing"
                className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="nav-pricing"
              >
                Pricing
              </Link>
              <Button
                onClick={() => scrollToSection("builder-form")}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="nav-start-free"
              >
                Start Free
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border pt-4 pb-4">
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection("features")}
                className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors text-left"
                data-testid="mobile-nav-features"
              >
                Features
              </button>
              <Link
                href="/templates"
                className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="mobile-nav-templates"
              >
                Templates
              </Link>
              <Link
                href="/pricing"
                className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                data-testid="mobile-nav-pricing"
              >
                Pricing
              </Link>
              <Button
                onClick={() => scrollToSection("builder-form")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 mt-2"
                data-testid="mobile-nav-start-free"
              >
                Start Free
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
