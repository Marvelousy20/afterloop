export const pricing = {
  currency: "USD",
  starter: {
    id: "starter",
    name: "Starter",
    monthlyUsd: 49,
    cases: 100,
    summary: "Core case and policy workflows for a focused after-sales team.",
    features: [
      "Customer request intake and case records",
      "Purchase, product and policy references",
      "Eligibility and operational status tracking",
      "Draft resolutions and review notes",
      "Customer update drafts",
    ],
  },
  growth: {
    id: "growth",
    name: "Growth",
    monthlyUsd: 149,
    cases: 500,
    summary: "Reliability insight and expanded team workflows for growing operations.",
    features: [
      "Everything in Starter",
      "Intended product reliability analytics",
      "Expanded team review workflows",
      "Batch, supplier and fault pattern views",
      "Warranty expenditure summaries from entered records",
    ],
  },
  enterprise: {
    id: "enterprise",
    name: "Enterprise",
    summary: "Custom volume, integrations and support for complex after-sales operations.",
    features: [
      "Tailored case volume",
      "Integration planning with existing systems",
      "Dedicated commercial support",
      "Multi-location fulfilment coordination",
    ],
  },
} as const;
