export const contact = {
  email: "care@resolvdeck.com" as string | null,
  phone: null as string | null,
  address: null as string | null,
} as const;

export const enquiryTopics = [
  { value: "sales", label: "Sales" },
  { value: "integration", label: "Integration" },
  { value: "support", label: "Support" },
  { value: "privacy", label: "Privacy" },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]["value"];
