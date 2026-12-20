"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import {
  emptyPolicy,
  emptyProduct,
  emptyPurchase,
  useWorkspace,
} from "@/components/workspace/workspace-provider";
import type { PolicyKind, PolicyRecord, ProductRecord, PurchaseRecord } from "@/lib/domain/types";
import { formatDate, formatMoney } from "@/lib/format";

export default function ProductsPage() {
  const workspace = useWorkspace();
  const [product, setProduct] = useState<ProductRecord>(emptyProduct());
  const [purchase, setPurchase] = useState<PurchaseRecord>(emptyPurchase());
  const [policy, setPolicy] = useState<PolicyRecord>(emptyPolicy());
  const locale = workspace.business?.locale ?? "en";

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-slate">Products & policies</p>
        <h1 className="text-3xl">Catalogue, purchases and rules</h1>
        <p className="mt-2 max-w-2xl text-slate">
          Enter the records your team would use to verify a case. Merchant policies and
          statutory rights are stored separately. No universal warranty rule is assumed.
        </p>
      </div>

      <section className="rounded-[16px] border border-line bg-surface p-5">
        <h2 className="text-xl">Product record</h2>
        <form
          className="mt-4 grid gap-4 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!product.name.trim() || !product.sku.trim()) return;
            workspace.upsertProduct(product);
            setProduct(emptyProduct());
          }}
        >
          <Field label="Product name" htmlFor="product-name">
            <Input id="product-name" value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} />
          </Field>
          <Field label="Model" htmlFor="model">
            <Input id="model" value={product.model} onChange={(e) => setProduct({ ...product, model: e.target.value })} />
          </Field>
          <Field label="SKU" htmlFor="sku">
            <Input id="sku" className="font-mono" value={product.sku} onChange={(e) => setProduct({ ...product, sku: e.target.value })} />
          </Field>
          <Field label="Batch" htmlFor="batch" hint="Optional">
            <Input id="batch" value={product.batch} onChange={(e) => setProduct({ ...product, batch: e.target.value })} />
          </Field>
          <Field label="Supplier" htmlFor="supplier" hint="Optional">
            <Input id="supplier" value={product.supplier} onChange={(e) => setProduct({ ...product, supplier: e.target.value })} />
          </Field>
          <Field label="Warranty duration (months)" htmlFor="warranty">
            <Input id="warranty" value={product.warrantyMonths} onChange={(e) => setProduct({ ...product, warrantyMonths: e.target.value })} />
          </Field>
          <Field label="Policy version" htmlFor="policy-version">
            <Input id="policy-version" value={product.policyVersion} onChange={(e) => setProduct({ ...product, policyVersion: e.target.value })} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Return rules" htmlFor="return-rules">
              <Textarea id="return-rules" value={product.returnRules} onChange={(e) => setProduct({ ...product, returnRules: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Statutory notes" htmlFor="statutory" hint="Record applicable consumer rights separately from merchant policy.">
              <Textarea id="statutory" value={product.statutoryNotes} onChange={(e) => setProduct({ ...product, statutoryNotes: e.target.value })} />
            </Field>
          </div>
          <Button type="submit">Save product</Button>
        </form>
        <RecordList
          empty="No products recorded."
          items={workspace.products.map((item) => ({
            id: item.id,
            title: `${item.name} · ${item.sku}`,
            detail: [item.model, item.batch && `Batch ${item.batch}`, item.supplier].filter(Boolean).join(" · "),
            onDelete: () => workspace.deleteProduct(item.id),
          }))}
        />
      </section>

      <section className="rounded-[16px] border border-line bg-surface p-5">
        <h2 className="text-xl">Purchase record</h2>
        <form
          className="mt-4 grid gap-4 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!purchase.orderReference.trim()) return;
            workspace.upsertPurchase(purchase);
            setPurchase(emptyPurchase());
          }}
        >
          <Field label="Order reference" htmlFor="order-ref">
            <Input id="order-ref" className="font-mono" value={purchase.orderReference} onChange={(e) => setPurchase({ ...purchase, orderReference: e.target.value })} />
          </Field>
          <Field label="Product" htmlFor="purchase-product">
            <Select id="purchase-product" value={purchase.productId} onChange={(e) => setPurchase({ ...purchase, productId: e.target.value })}>
              <option value="">Select a product</option>
              {workspace.products.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Purchase date" htmlFor="purchase-date">
            <Input id="purchase-date" type="date" value={purchase.purchaseDate} onChange={(e) => setPurchase({ ...purchase, purchaseDate: e.target.value })} />
          </Field>
          <Field label="Amount" htmlFor="amount">
            <Input id="amount" value={purchase.amount} onChange={(e) => setPurchase({ ...purchase, amount: e.target.value })} />
          </Field>
          <Field label="Currency" htmlFor="purchase-currency">
            <Input id="purchase-currency" value={purchase.currency} onChange={(e) => setPurchase({ ...purchase, currency: e.target.value })} />
          </Field>
          <Field label="Customer reference" htmlFor="customer-ref" hint="Optional">
            <Input id="customer-ref" value={purchase.customerReference} onChange={(e) => setPurchase({ ...purchase, customerReference: e.target.value })} />
          </Field>
          <Button type="submit">Save purchase</Button>
        </form>
        <RecordList
          empty="No purchases recorded."
          items={workspace.purchases.map((item) => ({
            id: item.id,
            title: item.orderReference,
            detail: `${formatDate(item.purchaseDate, locale)} · ${item.amount ? formatMoney(item.amount, item.currency, locale) : "Amount not entered"}`,
            onDelete: () => workspace.deletePurchase(item.id),
          }))}
        />
      </section>

      <section className="rounded-[16px] border border-line bg-surface p-5">
        <h2 className="text-xl">Policy text</h2>
        <form
          className="mt-4 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!policy.title.trim() || !policy.body.trim()) return;
            workspace.upsertPolicy(policy);
            setPolicy(emptyPolicy());
          }}
        >
          <Field label="Title" htmlFor="policy-title">
            <Input id="policy-title" value={policy.title} onChange={(e) => setPolicy({ ...policy, title: e.target.value })} />
          </Field>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Version" htmlFor="policy-ver">
              <Input id="policy-ver" value={policy.version} onChange={(e) => setPolicy({ ...policy, version: e.target.value })} />
            </Field>
            <Field label="Source" htmlFor="policy-kind">
              <Select
                id="policy-kind"
                value={policy.kind}
                onChange={(e) => setPolicy({ ...policy, kind: e.target.value as PolicyKind })}
              >
                <option value="merchant">Merchant policy</option>
                <option value="statutory">Statutory rights</option>
              </Select>
            </Field>
          </div>
          <Field label="Policy text" htmlFor="policy-body">
            <Textarea id="policy-body" value={policy.body} onChange={(e) => setPolicy({ ...policy, body: e.target.value })} />
          </Field>
          <Button type="submit">Save policy</Button>
        </form>
        <RecordList
          empty="No policies recorded."
          items={workspace.policies.map((item) => ({
            id: item.id,
            title: item.title,
            detail: `${item.kind === "statutory" ? "Statutory rights" : "Merchant policy"} · version ${item.version || "—"}`,
            onDelete: () => workspace.deletePolicy(item.id),
          }))}
        />
      </section>
    </div>
  );
}

function RecordList({
  items,
  empty,
}: {
  empty: string;
  items: { id: string; title: string; detail: string; onDelete: () => void }[];
}) {
  const [pending, setPending] = useState<string | null>(null);
  if (items.length === 0) return <p className="mt-4 text-sm text-slate">{empty}</p>;
  return (
    <ul className="mt-5 divide-y divide-line">
      {items.map((item) => (
        <li key={item.id} className="flex items-start justify-between gap-3 py-3">
          <div>
            <p className="font-medium">{item.title}</p>
            <p className="text-sm text-slate">{item.detail}</p>
          </div>
          {pending === item.id ? (
            <div className="flex gap-2">
              <Button variant="danger" onClick={item.onDelete}>
                Confirm
              </Button>
              <Button variant="secondary" onClick={() => setPending(null)}>
                Cancel
              </Button>
            </div>
          ) : (
            <Button variant="ghost" onClick={() => setPending(item.id)}>
              Delete
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}
