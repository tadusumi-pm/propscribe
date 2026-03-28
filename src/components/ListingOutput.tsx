import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, RefreshCw } from "lucide-react";

const MLS_CHAR_LIMITS: Record<string, { label: string; limit: number }> = {
  california: { label: "California", limit: 1500 },
  "mid-atlantic": { label: "Mid-Atlantic", limit: 1000 },
  "south-florida": { label: "South Florida", limit: 800 },
  "hampton-roads": { label: "Hampton Roads VA", limit: 1000 },
  harrisonburg: { label: "Harrisonburg VA", limit: 750 },
  trreb: { label: "TRREB", limit: 463 },
  "not-sure": { label: "Not Sure", limit: 1000 },
};

interface ListingOutputProps {
  description: string;
  onRegenerate: () => void;
  isLoading: boolean;
  mlsSystem?: string;
}

const ListingOutput = ({ description, onRegenerate, isLoading, mlsSystem = "not-sure" }: ListingOutputProps) => {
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
      {(() => {
        const mls = MLS_CHAR_LIMITS[mlsSystem] || MLS_CHAR_LIMITS["not-sure"];
        const count = description.length;
        const pct = count / mls.limit;
        const colorClass = pct > 1 ? "text-destructive" : pct > 0.9 ? "text-orange-500" : "text-muted-foreground";
        return (
          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-muted-foreground">
              Always review AI-generated content before publishing to MLS.
            </p>
            <p className={`text-xs font-medium ${colorClass}`}>
              {count.toLocaleString()} / {mls.limit.toLocaleString()} chars ({mls.label})
            </p>
          </div>
        );
      })()}
    </div>
  );
};

export default ListingOutput;
