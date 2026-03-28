import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, RefreshCw } from "lucide-react";

interface ListingOutputProps {
  description: string;
  onRegenerate: () => void;
  isLoading: boolean;
}

const ListingOutput = ({ description, onRegenerate, isLoading }: ListingOutputProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(description);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!description) return null;

  return (
    <div className="animate-fade-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">Your Listing Description</h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onRegenerate} disabled={isLoading}>
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      </div>
      <div className="relative rounded-lg border border-border bg-background p-6 shadow-soft">
        <div className="absolute top-0 left-0 w-full h-1 gradient-gold rounded-t-lg" />
        <p className="text-foreground leading-relaxed whitespace-pre-wrap font-body text-[15px]">
          {description}
        </p>
      </div>
      <p className="text-xs text-muted-foreground mt-3 text-center">
        Always review AI-generated content before publishing to MLS.
      </p>
    </div>
  );
};

export default ListingOutput;
