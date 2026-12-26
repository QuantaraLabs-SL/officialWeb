export type CookieCategory = "essential" | "analytics" | "functional" | "marketing";

export interface CookiePreferences {
  essential: boolean; // Always true
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
}

export interface ConsentRecord {
  consentId: string;
  timestamp: string; // ISO string
  policyVersion: string;
  preferences: CookiePreferences;
  userAgent?: string;
  language?: string;
  referrer?: string;
}

export interface CookieCategoryDetail {
  id: CookieCategory;
  name: string;
  description: string;
  required: boolean;
  examples: string[];
}

export const COOKIE_CATEGORIES: CookieCategoryDetail[] = [
  {
    id: "essential",
    name: "Essential preferences",
    description:
      "Required to remember your privacy choice in this browser. Cannot be disabled.",
    required: true,
    examples: ["Local consent record", "Consent cookie"],
  },
  {
    id: "analytics",
    name: "Analytics",
    description:
      "Reserved for optional measurement. Analytics tracking is not currently implemented on this website.",
    required: false,
    examples: ["Not currently used"],
  },
  {
    id: "functional",
    name: "Functional",
    description:
      "Reserved for optional convenience features. Functional tracking is not currently implemented on this website.",
    required: false,
    examples: ["Not currently used"],
  },
  {
    id: "marketing",
    name: "Marketing",
    description:
      "Reserved for optional marketing tags. Marketing tracking is not currently implemented on this website.",
    required: false,
    examples: ["Not currently used"],
  },
];
