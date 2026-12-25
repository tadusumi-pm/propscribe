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

// --- Tone-aware rewriting helpers (client-side templates) ---

const FEATURE_REWRITES: Record<string, Record<string, string>> = {
  professional: {
    "quartz countertops": "elegant quartz countertops",
    "hardwood floors": "warm hardwood flooring throughout",
    "granite countertops": "durable granite countertops",
    "stainless steel appliances": "stainless steel appliances",
    "smart home": "a fully integrated smart home system",
    "smart home system": "a fully integrated smart home system",
    "heated pool": "a resort-style heated pool",
    "pool": "a sparkling pool",
    "3-car garage": "an oversized three-car garage",
    "3 car garage": "an oversized three-car garage",
    "2-car garage": "an attached two-car garage",
    "2 car garage": "an attached two-car garage",
    "chef's kitchen": "a chef-caliber kitchen",
    "chefs kitchen": "a chef-caliber kitchen",
    "open floor plan": "a flowing open-concept layout",
    "open concept": "a flowing open-concept layout",
    "walk-in closet": "generous walk-in closets",
    "walk in closet": "generous walk-in closets",
    "fireplace": "a handsome fireplace",
    "crown molding": "refined crown molding",
    "new roof": "a recently replaced roof",
    "updated kitchen": "a thoughtfully updated kitchen",
    "updated bathrooms": "beautifully refreshed bathrooms",
    "new hvac": "a brand-new HVAC system",
    "solar panels": "energy-efficient solar panels",
    "ev charger": "a dedicated EV charging station",
    "wine cellar": "a temperature-controlled wine cellar",
    "home office": "a private home office",
    "bonus room": "a versatile bonus room",
    "primary suite": "a luxurious primary suite",
    "master suite": "a luxurious primary suite",
    "deck": "a generous deck perfect for entertaining",
    "patio": "a private patio ideal for relaxing",
    "backyard": "a beautifully landscaped backyard",
    "landscaping": "professionally designed landscaping",
    "professional-grade appliances": "professional-grade appliances",
  },
  luxury: {
    "quartz countertops": "bespoke quartz countertops",
    "hardwood floors": "rich hardwood floors flowing throughout",
    "granite countertops": "imported granite countertops",
    "stainless steel appliances": "premium stainless steel appliances",
    "smart home": "a state-of-the-art smart home ecosystem",
    "smart home system": "a state-of-the-art smart home ecosystem",
    "heated pool": "a resort-caliber heated pool and spa",
    "pool": "a stunning resort-style pool",
    "3-car garage": "an expansive three-car garage",
    "3 car garage": "an expansive three-car garage",
    "2-car garage": "an impeccably finished two-car garage",
    "2 car garage": "an impeccably finished two-car garage",
    "chef's kitchen": "a world-class chef's kitchen",
    "chefs kitchen": "a world-class chef's kitchen",
    "open floor plan": "a grand open-concept living space",
    "open concept": "a grand open-concept living space",
    "fireplace": "a statement fireplace",
    "wine cellar": "an enviable temperature-controlled wine cellar",
    "primary suite": "an opulent primary suite retreat",
    "master suite": "an opulent primary suite retreat",
    "deck": "an expansive entertaining deck with panoramic views",
    "backyard": "a meticulously curated outdoor sanctuary",
    "professional-grade appliances": "commercial-grade appliances",
  },
  warm: {
    "quartz countertops": "beautiful quartz countertops you'll love cooking on",
    "hardwood floors": "warm hardwood floors that give every room a welcoming feel",
    "granite countertops": "gorgeous granite countertops",
    "smart home": "a convenient smart home system",
    "smart home system": "a convenient smart home system",
    "heated pool": "a heated pool the whole family will enjoy",
    "pool": "a sparkling pool for sunny afternoons",
    "3-car garage": "a spacious three-car garage with room to spare",
    "3 car garage": "a spacious three-car garage with room to spare",
    "chef's kitchen": "a kitchen any home chef will adore",
    "chefs kitchen": "a kitchen any home chef will adore",
    "open floor plan": "an inviting open layout that brings everyone together",
    "open concept": "an inviting open layout that brings everyone together",
    "fireplace": "a cozy fireplace for cool evenings",
    "deck": "a lovely deck where you'll spend countless evenings",
    "backyard": "a wonderful backyard for gatherings and play",
    "primary suite": "a serene primary suite you'll look forward to retreating to",
    "master suite": "a serene primary suite you'll look forward to retreating to",
    "professional-grade appliances": "professional-grade appliances",
  },
  concise: {
    "quartz countertops": "quartz counters",
    "hardwood floors": "hardwood floors throughout",
    "smart home system": "smart home system",
    "smart home": "smart home",
    "heated pool": "heated pool",
    "3-car garage": "3-car garage",
    "3 car garage": "3-car garage",
    "chef's kitchen": "chef's kitchen",
    "chefs kitchen": "chef's kitchen",
    "professional-grade appliances": "pro-grade appliances",
  },
};

function polishFeatures(raw: string, tone: string): string {
  if (!raw.trim()) return "";
  const toneMap = { ...FEATURE_REWRITES.professional, ...(FEATURE_REWRITES[tone] || {}) };

  // Split on commas, "and", semicolons
  const items = raw.split(/[,;]+|\band\b/i).map((s) => s.trim().toLowerCase()).filter(Boolean);

  const polished = items.map((item) => {
    // Check for exact or partial match in rewrite map
    for (const [key, value] of Object.entries(toneMap)) {
      if (item.includes(key)) return value;
    }
    // No match — still clean it up (remove trailing periods, capitalize nicely)
    return item.replace(/\.$/, "");
  });

  // Deduplicate
  const unique = [...new Set(polished)];

  if (unique.length === 0) return "";
  if (unique.length === 1) return unique[0];
  if (unique.length === 2) return `${unique[0]} and ${unique[1]}`;
  return `${unique.slice(0, -1).join(", ")}, and ${unique[unique.length - 1]}`;
}

function polishNeighborhood(raw: string, tone: string): string {
  if (!raw.trim()) return "";
  const lower = raw.toLowerCase().trim();

  // Common casual patterns → polished rewrites
  const rewrites: Record<string, Record<string, string>> = {
    professional: {
      "good school": "a top-rated school district",
      "great school": "a top-rated school district",
      "top school": "a top-rated school district",
      "top-rated school": "a top-rated school district",
      "near downtown": "minutes from vibrant downtown dining and entertainment",
      "close to downtown": "minutes from vibrant downtown dining and entertainment",
      "quiet neighborhood": "a peaceful, established neighborhood",
      "quiet street": "a tranquil tree-lined street",
      "cul-de-sac": "a private cul-de-sac",
      "walk to shops": "within walking distance of shops and restaurants",
      "walkable": "a highly walkable neighborhood with everyday conveniences at your doorstep",
      "near parks": "steps from lush parks and green spaces",
      "near the beach": "moments from pristine beaches",
      "lake": "serene lake views",
    },
    warm: {
      "good school": "a wonderful school district families love",
      "great school": "a wonderful school district families love",
      "near downtown": "just a short stroll from all the best downtown spots",
      "quiet neighborhood": "a friendly, peaceful neighborhood",
      "near parks": "right next to beautiful parks the kids will love",
    },
    luxury: {
      "good school": "an elite, nationally recognized school district",
      "great school": "an elite, nationally recognized school district",
      "near downtown": "moments from world-class dining and cultural destinations",
      "quiet neighborhood": "an exclusive, prestigious enclave",
      "near the beach": "steps from sun-drenched coastline",
    },
  };

  const toneRewrites = { ...rewrites.professional, ...(rewrites[tone] || {}) };

  // Try to match known phrases within the input
  const parts = lower.split(/[,;]+|\band\b/i).map((s) => s.trim()).filter(Boolean);
  const polished = parts.map((part) => {
    for (const [key, value] of Object.entries(toneRewrites)) {
      if (part.includes(key)) return value;
    }
    // No match — clean up but keep as-is
    return part.replace(/\.$/, "");
  });

  const unique = [...new Set(polished)];

  if (unique.length === 0) return "";
  if (unique.length === 1) return `Nestled in ${unique[0]}`;
  return `Nestled in ${unique.slice(0, -1).join(", ")} and ${unique[unique.length - 1]}`;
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
  const tone = data.tone || "professional";
  const features = polishFeatures(data.features, tone);
  const neighborhood = polishNeighborhood(data.neighborhood, tone);

  // Short format (under 500 chars) — tight, punchy, single paragraph
  if (charLimit < 500) {
    return `${data.bedrooms}BR/${data.bathrooms}BA ${type} at ${addr}. ${data.sqft} sq ft${data.yearBuilt ? `, built ${data.yearBuilt}` : ""}.${features ? ` Highlights include ${features}.` : ""}${neighborhood ? ` ${neighborhood}.` : ""}${data.price ? ` ${data.price}.` : ""} Schedule your showing today.`;
  }

  // Medium format (500–900 chars) — two concise paragraphs
  if (charLimit <= 900) {
    return `Welcome to ${addr} — a well-appointed ${data.bedrooms}-bedroom, ${data.bathrooms}-bathroom ${type} offering ${data.sqft} square feet${data.yearBuilt ? `, built in ${data.yearBuilt}` : ""}.${features ? ` The residence has been thoughtfully appointed with ${features}.` : ""}

${neighborhood ? `${neighborhood}, this` : "This"} property combines thoughtful design with everyday convenience.${data.price ? ` Offered at ${data.price}.` : ""} Contact us to schedule a private tour.`;
  }

  // Full format (900+ chars) — three rich paragraphs
  return `Welcome to ${addr} — a meticulously maintained ${data.bedrooms}-bedroom, ${data.bathrooms}-bathroom ${type} spanning ${data.sqft} square feet${data.yearBuilt ? `, built in ${data.yearBuilt}` : ""}. ${features ? `The interior has been outfitted with ${features}, creating an atmosphere of refined comfort that sets it apart from the competition.` : "Every detail has been thoughtfully considered to create a seamless blend of form and function."}

${neighborhood ? `${neighborhood}, residents` : "Residents"} enjoy effortless access to everyday conveniences while retreating to a peaceful, established setting. The open-concept layout maximizes natural light throughout, while premium finishes underscore the quality craftsmanship found in every room.

${data.price ? `Offered at ${data.price}, this` : "This"} property represents an extraordinary opportunity for discerning buyers seeking a residence that delivers on both lifestyle and value. Schedule your private showing today.`;
}
