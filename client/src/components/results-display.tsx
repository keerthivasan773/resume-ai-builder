import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FileText, Mail, Download, Edit, Crown } from "lucide-react";
import { generatePDF } from "@/lib/pdf-generator";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

interface ResultsDisplayProps {
  resume: string;
  coverLetter: string;
}

export default function ResultsDisplay({ resume, coverLetter }: ResultsDisplayProps) {
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      await generatePDF(resume, "resume");
      toast({
        title: "Download Started",
        description: "Your resume PDF is being downloaded.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadCoverLetter = async () => {
    setIsDownloading(true);
    try {
      await generatePDF(coverLetter, "cover-letter");
      toast({
        title: "Download Started",
        description: "Your cover letter PDF is being downloaded.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section id="results-section" className="py-20 bg-muted/30" data-testid="results-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Your Professional Documents</h2>
          <p className="text-muted-foreground text-lg">AI-generated resume and cover letter tailored to your experience</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Resume Result */}
          <Card className="shadow-lg border border-border">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-primary" />
                  Professional Resume
                </h3>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" data-testid="button-edit-resume">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleDownloadPDF}
                    disabled={isDownloading}
                    data-testid="button-download-resume"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="p-6 max-h-96 overflow-y-auto">
              <div className="prose prose-sm max-w-none text-sm whitespace-pre-wrap" data-testid="resume-content">
                {resume}
              </div>
            </CardContent>
          </Card>

          {/* Cover Letter Result */}
          <Card className="shadow-lg border border-border">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground flex items-center">
                  <Mail className="w-5 h-5 mr-2 text-primary" />
                  Cover Letter
                </h3>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" data-testid="button-edit-cover-letter">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleDownloadCoverLetter}
                    disabled={isDownloading}
                    data-testid="button-download-cover-letter"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="p-6 max-h-96 overflow-y-auto">
              <div className="prose prose-sm max-w-none text-sm whitespace-pre-wrap" data-testid="cover-letter-content">
                {coverLetter}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
            data-testid="button-download-resume-pdf"
          >
            <Download className="w-5 h-5 mr-2" />
            {isDownloading ? "Generating..." : "Download Resume PDF (Free)"}
          </Button>
          
          <Link href="/pricing">
            <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 text-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl" data-testid="button-upgrade-premium">
              <Crown className="w-5 h-5 mr-2" />
              Upgrade for Premium Templates
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
