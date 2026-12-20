"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type {
  BusinessProfile,
  CaseRecord,
  PolicyRecord,
  ProductRecord,
  PurchaseRecord,
  WorkspaceState,
} from "@/lib/domain/types";
import { createId } from "@/lib/format";
import { readSession, subscribeSession, writeSession } from "@/lib/storage/session";

const empty: WorkspaceState = {
  business: null,
  products: [],
  purchases: [],
  policies: [],
  cases: [],
};

type WorkspaceContextValue = WorkspaceState & {
  ready: boolean;
  saveBusiness: (business: BusinessProfile) => void;
  upsertProduct: (product: ProductRecord) => void;
  deleteProduct: (id: string) => void;
  upsertPurchase: (purchase: PurchaseRecord) => void;
  deletePurchase: (id: string) => void;
  upsertPolicy: (policy: PolicyRecord) => void;
  deletePolicy: (id: string) => void;
  upsertCase: (record: CaseRecord) => void;
  deleteCase: (id: string) => void;
  resetWorkspace: () => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(
    subscribeSession,
    () => readSession("workspace", empty),
    () => empty,
  );
  const ready = useSyncExternalStore(
    subscribeSession,
    () => true,
    () => false,
  );

  const persist = useCallback((next: WorkspaceState) => {
    writeSession("workspace", next);
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      ...state,
      ready,
      saveBusiness: (business) => persist({ ...state, business }),
      upsertProduct: (product) =>
        persist({
          ...state,
          products: upsert(state.products, product),
        }),
      deleteProduct: (id) =>
        persist({ ...state, products: state.products.filter((item) => item.id !== id) }),
      upsertPurchase: (purchase) =>
        persist({
          ...state,
          purchases: upsert(state.purchases, purchase),
        }),
      deletePurchase: (id) =>
        persist({
          ...state,
          purchases: state.purchases.filter((item) => item.id !== id),
        }),
      upsertPolicy: (policy) =>
        persist({
          ...state,
          policies: upsert(state.policies, policy),
        }),
      deletePolicy: (id) =>
        persist({ ...state, policies: state.policies.filter((item) => item.id !== id) }),
      upsertCase: (record) =>
        persist({
          ...state,
          cases: upsert(state.cases, record),
        }),
      deleteCase: (id) =>
        persist({ ...state, cases: state.cases.filter((item) => item.id !== id) }),
      resetWorkspace: () => persist(empty),
    }),
    [persist, ready, state],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("Workspace provider missing");
  return context;
}

export function emptyProduct(): ProductRecord {
  return {
    id: createId("prd"),
    name: "",
    model: "",
    sku: "",
    batch: "",
    supplier: "",
    warrantyMonths: "",
    returnRules: "",
    policyVersion: "",
    statutoryNotes: "",
  };
}

export function emptyPurchase(): PurchaseRecord {
  return {
    id: createId("pur"),
    orderReference: "",
    productId: "",
    purchaseDate: "",
    currency: "USD",
    amount: "",
    customerReference: "",
  };
}

export function emptyPolicy(): PolicyRecord {
  return {
    id: createId("pol"),
    title: "",
    version: "",
    kind: "merchant",
    body: "",
  };
}

export function emptyCase(): CaseRecord {
  const now = new Date().toISOString();
  return {
    id: createId("case"),
    createdAt: now,
    updatedAt: now,
    customerName: "",
    customerEmail: "",
    orderReference: "",
    productId: "",
    type: "warranty",
    description: "",
    evidence: [],
    eligibility: "unverified",
    status: "draft",
    priority: "normal",
    proposedResolution: "none",
    reviewNotes: "",
    policyId: "",
    timeline: [
      {
        id: createId("evt"),
        at: now,
        label: "Case created",
        detail: "Draft opened in the workspace.",
      },
    ],
    escalation: "none",
    customerUpdateDraft: "",
    policyChecklist: [
      { id: "purchase", label: "Purchase record identified", checked: false },
      { id: "policy", label: "Applicable policy reviewed", checked: false },
      { id: "evidence", label: "Evidence reviewed", checked: false },
      { id: "rights", label: "Statutory rights considered", checked: false },
    ],
    resolutionCost: "",
    costCurrency: "USD",
  };
}

function upsert<T extends { id: string }>(items: T[], next: T): T[] {
  const index = items.findIndex((item) => item.id === next.id);
  if (index === -1) return [next, ...items];
  return items.map((item) => (item.id === next.id ? next : item));
}
