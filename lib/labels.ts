import type {
  CaseStatus,
  CaseType,
  Eligibility,
  Escalation,
  Priority,
  ResolutionType,
} from "@/lib/domain/types";

export const caseTypeLabels: Record<CaseType, string> = {
  warranty: "Warranty claim",
  complaint: "Complaint",
  return: "Return",
  repair: "Repair",
  replacement: "Replacement",
  refund: "Refund",
};

export const eligibilityLabels: Record<Eligibility, string> = {
  unverified: "Unverified",
  needs_evidence: "Needs evidence",
  eligible: "Eligible",
  ineligible_review: "Ineligible, subject to review",
};

export const statusLabels: Record<CaseStatus, string> = {
  draft: "Draft",
  awaiting_evidence: "Awaiting evidence",
  review: "In review",
  approved: "Approved",
  fulfilment: "Fulfilment",
  resolved: "Resolved",
};

export const priorityLabels: Record<Priority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
  urgent: "Urgent",
};

export const resolutionLabels: Record<ResolutionType, string> = {
  none: "Not proposed",
  troubleshooting: "Troubleshooting",
  assessment: "Professional assessment",
  repair: "Repair",
  exchange: "Exchange",
  return: "Return",
  refund: "Refund",
};

export const escalationLabels: Record<Escalation, string> = {
  none: "No escalation",
  safety: "Safety review",
  dispute: "Disputed decision",
  duplicate: "Suspected duplicate",
};

export const industries = [
  "Electronics retail",
  "Appliance retail",
  "E-commerce",
  "Furniture",
  "Fashion",
  "Automobile dealership",
  "Industrial equipment",
  "Manufacturing",
  "Other",
] as const;
