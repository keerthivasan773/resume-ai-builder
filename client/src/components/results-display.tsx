import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FileText, Mail, Download, Edit, Crown } from "lucide-react";
import { generatePDF } from "@/lib/pdf-generator";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import RichTextEditor from "./rich-text-editor";
import { AdSenseResultsBanner } from "./adsense-banner";

interface ResultsDisplayProps {
  resume: string;
  coverLetter: string;
}

export default function ResultsDisplay({ resume, coverLetter }: ResultsDisplayProps) {
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);
  const [editableResume, setEditableResume] = useState(resume);
  const [editableCoverLetter, setEditableCoverLetter] = useState(coverLetter);
  const [editsUsed, setEditsUsed] = useState(0);
  const [showEditor, setShowEditor] = useState(false);
  const maxFreeEdits = 3;
  const isPremium = false; // This would come from user context in a real app

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      await generatePDF(editableResume, "resume");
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

  const handleResumeEdit = (newContent: string) => {
    setEditableResume(newContent);
    setEditsUsed(prev => prev + 1);
  };

  const handleCoverLetterEdit = (newContent: string) => {
    setEditableCoverLetter(newContent);
    setEditsUsed(prev => prev + 1);
  };

  const handleDownloadCoverLetter = async () => {
    setIsDownloading(true);
    try {
      await generatePDF(editableCoverLetter, "cover-letter");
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

        <div className="space-y-8">
          {/* Rich Text Editor for Resume */}
          <RichTextEditor
            content={editableResume}
            title="Professional Resume"
            onChange={handleResumeEdit}
            editsUsed={editsUsed}
            maxFreeEdits={maxFreeEdits}
            isPremium={isPremium}
          />

          {/* AdSense Banner */}
          <div className="flex justify-center">
            <AdSenseResultsBanner />
          </div>

          {/* Rich Text Editor for Cover Letter */}
          <RichTextEditor
            content={editableCoverLetter}
            title="Cover Letter"
            onChange={handleCoverLetterEdit}
            editsUsed={editsUsed}
            maxFreeEdits={maxFreeEdits}
            isPremium={isPremium}
          />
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
