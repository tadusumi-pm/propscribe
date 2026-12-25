export const FAIR_HOUSING_TERMS = [
  "families", "family-friendly", "kids", "children", "singles", "couples", "adults only",
  "bachelor", "retirees", "elderly", "church", "mosque", "synagogue", "temple",
  "Christian", "Jewish", "Muslim", "ethnic", "exclusive", "handicapped",
];
export const SENSITIVE_TERMS = [
  "lockbox", "code", "gate", "alarm", "combination", "divorce", "vacant", "deceased", "foreclosure",
];

export function findFlaggedWords(features: string, neighborhood: string) {
  const scan = (terms: string[]) => {
    const pattern = new RegExp(`\\b(?:${terms.join("|").replace(/ /g, "\\s+")})\\b`, "gi");
    return [...new Set([...(features.match(pattern) || []), ...(neighborhood.match(pattern) || [])])];
  };
  return { fairHousing: scan(FAIR_HOUSING_TERMS), sensitive: scan(SENSITIVE_TERMS) };
}

export function removeContactDetails(text: string) {
  const removed: string[] = [];
  let cleaned = text;
  const rules: [string, RegExp][] = [
    ["email addresses", /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi],
    ["website links", /\b(?:https?:\/\/|www\.)[^\s<>"']+|\b(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:com|org|net|edu|gov|io|co|us|ca|uk|info|biz|app|dev|realestate|realtor|homes|[a-z]{2,})(?:\/[\w/?#=&%+~.:-]*)?\b/gi],
    ["phone numbers", /(?<![\w])(?:\+\d(?:[ .()-]*\d){7,14}|(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}|\d{3}[.-]\d{4})(?:\s*(?:ext\.?|x)\s*\d+)?(?![\w])/gi],
  ];
  for (const [label, pattern] of rules) {
    cleaned = cleaned.replace(pattern, () => {
      if (!removed.includes(label)) removed.push(label);
      return "";
    });
  }
  return { text: cleaned.replace(/[ \t]{2,}/g, " ").replace(/ +([,.;!?])/g, "$1").trim(), removed };
}