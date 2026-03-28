import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import PropertyForm, { type PropertyData } from "@/components/PropertyForm";
import ListingOutput from "@/components/ListingOutput";
import { generateListingLocally } from "@/lib/generateListing";
import { Building2 } from "lucide-react";

const Index = () => {
  const [description, setDescription] = useState("");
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
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = async (data: PropertyData) => {
    setIsLoading(true);
    setFormData(data);
    setHasGenerated(true);
    try {
      const result = await generateListingLocally(data);
      setDescription(result);
    } catch {
      setDescription("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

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

        <section>
          <ListingOutput
            description={description}
            onRegenerate={handleRegenerate}
            isLoading={isLoading}
            mlsSystem={hasGenerated ? formData.mlsSystem : undefined}
          />
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center">
        <p className="text-sm text-muted-foreground font-body">
          PropScribe — The fastest way to write listings that sell.
        </p>
      </footer>
    </div>
  );
};

export default Index;
