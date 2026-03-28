import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Loader2 } from "lucide-react";

export interface PropertyData {
  address: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  yearBuilt: string;
  price: string;
  features: string;
  neighborhood: string;
  tone: string;
  mlsSystem: string;
}

interface PropertyFormProps {
  onGenerate: (data: PropertyData) => void;
  isLoading: boolean;
}

const PropertyForm = ({ onGenerate, isLoading }: PropertyFormProps) => {
  const [form, setForm] = useState<PropertyData>({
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

  const update = (key: keyof PropertyData, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = { ...form, price: form.price.replace(/[^0-9]/g, "") };
    if (cleaned.price) cleaned.price = `$${Number(cleaned.price).toLocaleString("en-US")}`;
    onGenerate(cleaned);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1.5">
        <Label htmlFor="address" className="text-sm font-medium text-foreground">Property Address</Label>
        <Input
          id="address"
          placeholder="123 Oak Avenue, Austin, TX 78701"
          value={form.address}
          onChange={(e) => update("address", e.target.value)}
          className="bg-background border-border focus:ring-accent"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Property Type</Label>
          <Select value={form.propertyType} onValueChange={(v) => update("propertyType", v)} required>
            <SelectTrigger className="bg-background border-border">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="condo">Condo</SelectItem>
              <SelectItem value="townhome">Townhome</SelectItem>
              <SelectItem value="single-family">Single Family</SelectItem>
              <SelectItem value="multi-family">Multi-Family</SelectItem>
              <SelectItem value="luxury">Luxury Estate</SelectItem>
              <SelectItem value="land">Vacant Land</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Listing Price</Label>
          <Input
            placeholder="$750,000"
            value={form.price}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9]/g, "");
              const formatted = raw ? `$${Number(raw).toLocaleString("en-US")}` : "";
              update("price", formatted);
            }}
            className="bg-background border-border"
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Beds</Label>
          <Input placeholder="4" value={form.bedrooms} onChange={(e) => update("bedrooms", e.target.value)} className="bg-background border-border" required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Baths</Label>
          <Input placeholder="3" value={form.bathrooms} onChange={(e) => update("bathrooms", e.target.value)} className="bg-background border-border" required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Sq Ft</Label>
          <Input placeholder="2,800" value={form.sqft} onChange={(e) => update("sqft", e.target.value)} className="bg-background border-border" required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Year Built</Label>
          <Input placeholder="2019" value={form.yearBuilt} onChange={(e) => update("yearBuilt", e.target.value)} className="bg-background border-border" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">Key Features & Upgrades</Label>
        <Textarea
          placeholder="Quartz countertops, chef's kitchen, hardwood floors, smart home system, heated pool, 3-car garage..."
          value={form.features}
          onChange={(e) => update("features", e.target.value)}
          className="bg-background border-border min-h-[100px] resize-none"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">Your MLS System</Label>
        <Select value={form.mlsSystem} onValueChange={(v) => update("mlsSystem", v)}>
          <SelectTrigger className="bg-background border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="california">California (1,500 chars)</SelectItem>
            <SelectItem value="mid-atlantic">Mid-Atlantic (1,000 chars)</SelectItem>
            <SelectItem value="south-florida">South Florida (800 chars)</SelectItem>
            <SelectItem value="hampton-roads">Hampton Roads VA (1,000 chars)</SelectItem>
            <SelectItem value="harrisonburg">Harrisonburg VA (750 chars)</SelectItem>
            <SelectItem value="trreb">TRREB (463 chars)</SelectItem>
            <SelectItem value="not-sure">Not Sure (1,000 chars)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Neighborhood / Location Highlights</Label>
          <Input
            placeholder="Near top-rated schools, parks, downtown..."
            value={form.neighborhood}
            onChange={(e) => update("neighborhood", e.target.value)}
            className="bg-background border-border"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Writing Tone</Label>
          <Select value={form.tone} onValueChange={(v) => update("tone", v)}>
            <SelectTrigger className="bg-background border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="luxury">Luxury & Aspirational</SelectItem>
              <SelectItem value="warm">Warm & Inviting</SelectItem>
              <SelectItem value="concise">Short & Punchy</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button type="submit" variant="gold" size="lg" className="w-full text-base" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating Description...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Listing Description
          </>
        )}
      </Button>
    </form>
  );
};

export default PropertyForm;
