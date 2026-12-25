import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import PropertyForm, { type PropertyData } from "@/components/PropertyForm";
import ListingOutput from "@/components/ListingOutput";
import { generateListingLocally } from "@/lib/generateListing";
import { findFlaggedWords, removeContactDetails } from "@/lib/listingSafety";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { Building2 } from "lucide-react";

const Index = () => {
  const [versions, setVersions] = useState<{ description: string; mlsSystem: string; removed: string[] }[]>([]);
  const [pendingData, setPendingData] = useState<PropertyData | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<PropertyData>({
    address: "",
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    yearBuilt: "",
    price: "",
    features: "",
    neighborhood: "",
    tone: "professional",
    mlsSystem: "not-sure",
  });
  const generate = async (data: PropertyData) => {
    setIsLoading(true);
    setError("");
    try {
      const removed = new Set<string>();
      const safeData = { ...data };
      for (const key of Object.keys(safeData) as (keyof PropertyData)[]) {
        const safe = removeContactDetails(safeData[key]);
        safeData[key] = safe.text;
        safe.removed.forEach((category) => removed.add(category));
      }
      const result = removeContactDetails(await generateListingLocally(safeData));
      result.removed.forEach((category) => removed.add(category));
      setVersions((previous) => [...previous, { description: result.text, mlsSystem: data.mlsSystem, removed: [...removed] }]);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = (data: PropertyData) => {
    if (isLoading) return;
    const flagged = findFlaggedWords(data.features, data.neighborhood);
    if (flagged.fairHousing.length || flagged.sensitive.length) setPendingData({ ...data });
    else void generate(data);
  };
  const flagged = pendingData ? findFlaggedWords(pendingData.features, pendingData.neighborhood) : null;

  const handleRegenerate = () => {
    // Build cleaned data from current form state (same logic as PropertyForm submit)
    const cleaned = { ...formData, price: formData.price.replace(/[^0-9]/g, "") };
    if (cleaned.price) cleaned.price = `$${Number(cleaned.price).toLocaleString("en-US")}`;
    handleGenerate(cleaned);
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <main className="max-w-3xl mx-auto px-6 py-12 md:py-16 space-y-12">
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-md gradient-gold flex items-center justify-center">
              <Building2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-foreground">Property Details</h2>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-soft">
            <PropertyForm onGenerate={handleGenerate} isLoading={isLoading} formData={formData} onFormChange={setFormData} />
          </div>
        </section>

        <section className="space-y-10" aria-label="Generated listing versions">
          {error && <p role="alert" className="text-destructive">{error}</p>}
          {versions.length > 0 && <p className="text-sm text-muted-foreground">Versions stay on this page only. Refreshing or closing the tab clears them.</p>}
          {versions.map((version, index) => <ListingOutput
            key={index}
            version={index + 1}
            description={version.description}
            onRegenerate={handleRegenerate}
            isLoading={isLoading}
            mlsSystem={version.mlsSystem}
            removed={version.removed}
          />)}
        </section>
      </main>

      <AlertDialog open={!!pendingData} onOpenChange={(open) => { if (!open) setPendingData(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Review flagged wording</AlertDialogTitle>
            <AlertDialogDescription>These words in your features or location notes may raise fair housing concerns or disclose sensitive details. Edit your notes or continue anyway. This check is not a guarantee of MLS compliance.</AlertDialogDescription>
          </AlertDialogHeader>
          {flagged?.fairHousing.length > 0 && <p className="text-sm"><strong>Fair housing terms:</strong> {flagged.fairHousing.join(", ")}</p>}
          {flagged?.sensitive.length > 0 && <p className="text-sm"><strong>Sensitive details:</strong> {flagged.sensitive.join(", ")}</p>}
          <AlertDialogFooter>
            <AlertDialogCancel>Go back and edit</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (pendingData) void generate(pendingData); }}>Continue anyway</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <footer className="border-t border-border py-8 text-center">
        <p className="text-sm text-muted-foreground font-body">
          PropScribe — The fastest way to write listings that sell.
        </p>
      </footer>
    </div>
  );
};

export default Index;
