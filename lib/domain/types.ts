export type CaseType =
  | "warranty"
  | "complaint"
  | "return"
  | "repair"
  | "replacement"
  | "refund";

export type Eligibility =
  | "unverified"
  | "needs_evidence"
  | "eligible"
  | "ineligible_review";

export type CaseStatus =
  | "draft"
  | "awaiting_evidence"
  | "review"
  | "approved"
  | "fulfilment"
  | "resolved";

export type Priority = "low" | "normal" | "high" | "urgent";

export type ResolutionType =
  | "none"
  | "troubleshooting"
  | "assessment"
  | "repair"
  | "exchange"
  | "return"
  | "refund";

export type Escalation = "none" | "safety" | "dispute" | "duplicate";

export type PolicyKind = "merchant" | "statutory";

export type EvidenceMeta = {
  name: string;
  type: string;
  size: number;
};

export type TimelineEvent = {
  id: string;
  at: string;
  label: string;
  detail: string;
};

export type PolicyCheck = {
  id: string;
  label: string;
  checked: boolean;
};

export type BusinessProfile = {
  name: string;
  industry: string;
  locale: string;
  currency: string;
  website: string;
};

export type ProductRecord = {
  id: string;
  name: string;
  model: string;
  sku: string;
  batch: string;
  supplier: string;
  warrantyMonths: string;
  returnRules: string;
  policyVersion: string;
  statutoryNotes: string;
};

export type PurchaseRecord = {
  id: string;
  orderReference: string;
  productId: string;
  purchaseDate: string;
  currency: string;
  amount: string;
  customerReference: string;
};

export type PolicyRecord = {
  id: string;
  title: string;
  version: string;
  kind: PolicyKind;
  body: string;
};

export type CaseRecord = {
  id: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  customerEmail: string;
  orderReference: string;
  productId: string;
  type: CaseType;
  description: string;
  evidence: EvidenceMeta[];
  eligibility: Eligibility;
  status: CaseStatus;
  priority: Priority;
  proposedResolution: ResolutionType;
  reviewNotes: string;
  policyId: string;
  timeline: TimelineEvent[];
  escalation: Escalation;
  customerUpdateDraft: string;
  policyChecklist: PolicyCheck[];
  resolutionCost: string;
  costCurrency: string;
};

export type WorkspaceState = {
  business: BusinessProfile | null;
  products: ProductRecord[];
  purchases: PurchaseRecord[];
  policies: PolicyRecord[];
  cases: CaseRecord[];
};

export type PortalDraft = {
  orderReference: string;
  contactName: string;
  contactEmail: string;
  issueType: CaseType;
  description: string;
  evidence: EvidenceMeta[];
  savedAt: string | null;
};

export type EnquiryDraft = {
  name: string;
  email: string;
  company: string;
  topic: string;
  message: string;
};
