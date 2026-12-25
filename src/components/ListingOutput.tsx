import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Check, RefreshCw } from "lucide-react";
import { removeContactDetails } from "@/lib/listingSafety";
import { toast } from "@/hooks/use-toast";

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
  version: number;
  removed: string[];
}

const ListingOutput = ({ description, onRegenerate, isLoading, mlsSystem = "not-sure", version, removed }: ListingOutputProps) => {
  const [copied, setCopied] = useState(false);
  const [editedText, setEditedText] = useState(description);

  useEffect(() => {
    setEditedText(description);
  }, [description]);

  const handleCopy = async () => {
    const safe = removeContactDetails(editedText);
    if (safe.removed.length) {
      setEditedText(safe.text);
      toast({ title: "Contact details removed", description: `Removed ${safe.removed.join(", ")} before copying.` });
    }
    try {
      await navigator.clipboard.writeText(safe.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Unable to copy", description: "Select the description and copy it manually.", variant: "destructive" });
    }
  };

  if (!description) return null;

  const mls = MLS_CHAR_LIMITS[mlsSystem] || MLS_CHAR_LIMITS["not-sure"];
  const count = editedText.length;
  const pct = count / mls.limit;
  const colorClass = pct > 1 ? "text-destructive" : pct > 0.9 ? "text-amber-500" : "text-muted-foreground";
  const overBy = count - mls.limit;

  return (
    <article className="animate-fade-up" aria-label={`Listing version ${version}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">Your Listing Description — Version {version}</h3>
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
      {removed.length > 0 && <p role="status" className="mb-3 text-sm text-primary">Removed {removed.join(", ")} from this description.</p>}
      <div className="relative rounded-lg border border-border bg-background shadow-soft">
        <div className="absolute top-0 left-0 w-full h-1 gradient-gold rounded-t-lg" />
        <Textarea
          aria-label={`Description version ${version}`}
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          className="border-0 focus-visible:ring-0 min-h-[200px] resize-none text-foreground leading-relaxed font-body text-[15px] p-6 pt-4"
        />
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Always review descriptions before publishing to MLS.
          </p>
          <p className={`text-xs font-medium ${colorClass}`}>
            {count.toLocaleString()} / {mls.limit.toLocaleString()} chars ({mls.label})
          </p>
        </div>
        {overBy > 0 && (
          <p className="text-xs font-medium text-destructive text-right">
            Too long for {mls.label} — consider trimming {overBy.toLocaleString()} character{overBy !== 1 ? "s" : ""}
          </p>
        )}
      </div>
    </article>
  );
};

export default ListingOutput;
