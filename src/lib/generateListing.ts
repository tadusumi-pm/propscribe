import type { PropertyData } from "@/components/PropertyForm";

const MLS_CHAR_LIMITS: Record<string, number> = {
  california: 1500,
  "mid-atlantic": 1000,
  "south-florida": 800,
  "hampton-roads": 1000,
  harrisonburg: 750,
  trreb: 463,
  "not-sure": 1000,
};

const TONES: Record<string, string> = {
  professional: "Write in a polished, professional MLS style.",
  luxury: "Write in a luxurious, aspirational tone that evokes exclusivity and sophistication.",
  warm: "Write in a warm, inviting tone that helps buyers picture themselves living there.",
  concise: "Write in a short, punchy style. Be direct and highlight only the strongest selling points.",
};

export function buildPrompt(data: PropertyData): string {
  const toneInstruction = TONES[data.tone] || TONES.professional;

  return `You are an expert real estate copywriter. Generate a compelling MLS listing description for the following property. ${toneInstruction}

Property Details:
- Address: ${data.address || "Not specified"}
- Type: ${data.propertyType || "Residential"}
- Bedrooms: ${data.bedrooms}
- Bathrooms: ${data.bathrooms}
- Square Feet: ${data.sqft}
- Year Built: ${data.yearBuilt || "Not specified"}
- Price: ${data.price || "Not specified"}
- Key Features: ${data.features}
- Neighborhood: ${data.neighborhood || "Not specified"}

Write 2-3 paragraphs. Do NOT include a headline or title — just the description body. Make it vivid, specific, and compelling. Avoid clichés like "dream home" or "must see." Focus on what makes this property unique.`;
}

// Client-side mock generation for demo purposes
export async function generateListingLocally(data: PropertyData): Promise<string> {
  await new Promise((r) => setTimeout(r, 1800));

  const type = data.propertyType === "luxury" ? "luxury estate" : 
               data.propertyType === "condo" ? "condominium" : 
               data.propertyType === "townhome" ? "townhome" :
               data.propertyType === "multi-family" ? "multi-family residence" : "home";

  const charLimit = MLS_CHAR_LIMITS[data.mlsSystem] || 1000;
  const addr = data.address || "this exceptional property";
  const featuresText = data.features ? data.features.toLowerCase() : "";

  // Short format (under 500 chars) — tight, punchy, single paragraph
  if (charLimit < 500) {
    return `${data.bedrooms}BR/${data.bathrooms}BA ${type} at ${addr}. ${data.sqft} sq ft${data.yearBuilt ? `, built ${data.yearBuilt}` : ""}.${featuresText ? ` Features ${featuresText}.` : ""}${data.neighborhood ? ` Located ${data.neighborhood.toLowerCase()}.` : ""}${data.price ? ` ${data.price}.` : ""} Schedule your showing today.`;
  }

  // Medium format (500–900 chars) — two concise paragraphs
  if (charLimit <= 900) {
    return `Welcome to ${addr} — a well-appointed ${data.bedrooms}-bedroom, ${data.bathrooms}-bathroom ${type} offering ${data.sqft} square feet${data.yearBuilt ? `, built in ${data.yearBuilt}` : ""}.${featuresText ? ` This residence features ${featuresText}.` : ""}

${data.neighborhood ? `Situated ${data.neighborhood.toLowerCase()}, this` : "This"} property combines thoughtful design with everyday convenience.${data.price ? ` Offered at ${data.price}.` : ""} Contact us to schedule a private tour.`;
  }

  // Full format (900+ chars) — three rich paragraphs
  return `Welcome to ${addr} — a meticulously maintained ${data.bedrooms}-bedroom, ${data.bathrooms}-bathroom ${type} spanning ${data.sqft} square feet${data.yearBuilt ? `, built in ${data.yearBuilt}` : ""}. ${featuresText ? `This residence showcases ${featuresText}, creating an atmosphere of refined comfort that sets it apart from the competition.` : "Every detail has been thoughtfully considered to create a seamless blend of form and function."}

${data.neighborhood ? `Ideally situated ${data.neighborhood.toLowerCase()}, residents enjoy effortless access to everyday conveniences while retreating to a peaceful, established setting.` : "The location offers the perfect balance of convenience and tranquility."} The open-concept layout maximizes natural light throughout, while premium finishes underscore the quality craftsmanship found in every room.

${data.price ? `Offered at ${data.price}, this` : "This"} property represents an extraordinary opportunity for discerning buyers seeking a home that delivers on both lifestyle and value. Schedule your private showing today.`;
}
