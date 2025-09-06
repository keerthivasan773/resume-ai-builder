import { useState, useEffect } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Save, Crown, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

interface RichTextEditorProps {
  content: string;
  title: string;
  onChange: (content: string) => void;
  editsUsed: number;
  maxFreeEdits: number;
  isPremium: boolean;
}

export default function RichTextEditor({
  content,
  title,
  onChange,
  editsUsed,
  maxFreeEdits,
  isPremium
}: RichTextEditorProps) {
  const [editorContent, setEditorContent] = useState(content);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const { toast } = useToast();

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ 'align': [] }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['clean']
    ],
  };

  const formats = [
    'header', 'bold', 'italic', 'underline',
    'align', 'list', 'bullet'
  ];

  useEffect(() => {
    setEditorContent(content);
  }, [content]);

  const handleContentChange = (value: string) => {
    setEditorContent(value);
    setHasUnsavedChanges(value !== content);
  };

  const handleSave = () => {
    if (!hasUnsavedChanges) return;
    
    // Check if user has reached edit limit
    if (!isPremium && editsUsed >= maxFreeEdits) {
      setShowUpgradeModal(true);
      return;
    }

    onChange(editorContent);
    setHasUnsavedChanges(false);
    
    toast({
      title: "Changes Saved",
      description: isPremium 
        ? "Your edits have been saved successfully." 
        : `Edit ${editsUsed + 1}/${maxFreeEdits} saved. ${maxFreeEdits - editsUsed - 1} free edits remaining.`,
    });
  };

  const canEdit = isPremium || editsUsed < maxFreeEdits;

  return (
    <Card className="shadow-lg border border-border animate-fade-in-up" data-testid="rich-text-editor">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-foreground flex items-center">
            {title}
          </h3>
          <div className="flex items-center space-x-2">
            {!isPremium && (
              <Badge variant="outline" className="text-xs">
                {editsUsed}/{maxFreeEdits} free edits used
              </Badge>
            )}
            {isPremium && (
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                <Crown className="w-3 h-3 mr-1" />
                PREMIUM
              </Badge>
            )}
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        {!canEdit && (
          <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                You've reached the free edit limit. Upgrade to Premium for unlimited editing.
              </p>
            </div>
          </div>
        )}

        <div className={`transition-opacity duration-200 ${!canEdit ? 'opacity-50' : ''}`}>
          <ReactQuill
            value={editorContent}
            onChange={handleContentChange}
            modules={modules}
            formats={formats}
            readOnly={!canEdit}
            theme="snow"
            style={{
              height: '300px',
              marginBottom: '50px'
            }}
            data-testid="quill-editor"
          />
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center space-x-2">
            {hasUnsavedChanges && (
              <span className="text-sm text-orange-600 dark:text-orange-400">
                You have unsaved changes
              </span>
            )}
          </div>
          
          <div className="flex space-x-2">
            {!canEdit ? (
              <Link href="/pricing">
                <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white" data-testid="upgrade-button">
                  <Crown className="w-4 h-4 mr-2" />
                  Upgrade to Edit
                </Button>
              </Link>
            ) : (
              <Button
                onClick={handleSave}
                disabled={!hasUnsavedChanges}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="save-edit-button"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Edit
              </Button>
            )}
          </div>
        </div>
      </CardContent>

      {/* Upgrade Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="sm:max-w-md" data-testid="upgrade-modal">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Crown className="w-5 h-5 text-yellow-500 mr-2" />
              Upgrade Required
            </DialogTitle>
            <DialogDescription>
              You've reached the free edit limit. Upgrade to Premium to unlock unlimited editing and advanced templates.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-primary/5 to-secondary/10 p-4 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Premium Features:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Unlimited editing</li>
                <li>• 35+ premium templates</li>
                <li>• Advanced formatting options</li>
                <li>• Priority support</li>
              </ul>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setShowUpgradeModal(false)} className="flex-1" data-testid="modal-cancel">
                Maybe Later
              </Button>
              <Link href="/pricing" className="flex-1">
                <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white" data-testid="modal-upgrade">
                  Upgrade Now - $9.99/month
                </Button>
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}