import { describe, expect, it } from "vitest";
import { FAIR_HOUSING_TERMS, SENSITIVE_TERMS, findFlaggedWords, removeContactDetails } from "./listingSafety";

describe("input checks", () => {
  it.each(FAIR_HOUSING_TERMS)("flags fair housing term %s exactly", (word) => {
    expect(findFlaggedWords(`Patio, ${word.toUpperCase()}.`, "").fairHousing).toEqual([word.toUpperCase()]);
  });
  it.each(SENSITIVE_TERMS)("flags sensitive term %s in neighborhood notes", (word) => {
    expect(findFlaggedWords("", `near ${word}`).sensitive).toEqual([word]);
  });
  it("matches phrases and boundaries without flagging unrelated words", () => {
    expect(findFlaggedWords("family-friendly, adults only", "decode, gateway, alarmist")).toEqual({ fairHousing: ["family-friendly", "adults only"], sensitive: [] });
  });
});

describe("contact removal", () => {
  it.each(["(212) 555-0199", "212-555-0199", "212.555.0199", "2125550199", "+1 212 555 0199", "+44 20 7946 0958"])("removes phone %s", (phone) => {
    expect(removeContactDetails(`Call ${phone}`).removed).toContain("phone numbers");
    expect(removeContactDetails(`Call ${phone}`).text).not.toContain(phone);
  });
  it("removes emails and website links", () => {
    const result = removeContactDetails("agent@example.com https://example.com/tour www.example.org example.homes");
    expect(result.text).toBe("");
    expect(result.removed).toEqual(["email addresses", "website links"]);
  });
  it("preserves normal property numbers", () => {
    const text = "4 beds, 3 baths, 2,800 sq ft, built in 2019. Offered at $750,000.";
    expect(removeContactDetails(text)).toEqual({ text, removed: [] });
  });
});