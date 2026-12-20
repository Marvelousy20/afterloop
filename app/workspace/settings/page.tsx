"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import type { BusinessProfile } from "@/lib/domain/types";
import { industries } from "@/lib/labels";

export default function SettingsPage() {
  const router = useRouter();
  const { business, saveBusiness, resetWorkspace } = useWorkspace();
  const [form, setForm] = useState<BusinessProfile | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const values = form ?? business;

  if (!values) return null;

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <p className="text-sm text-slate">Settings</p>
        <h1 className="text-3xl">Business details</h1>
      </div>
      <form
        className="space-y-4 rounded-[16px] border border-line bg-surface p-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!values.name.trim() || !values.industry) return;
          saveBusiness({
            ...values,
            name: values.name.trim(),
            website: values.website.trim(),
          });
          setForm(null);
        }}
      >
        <Field label="Business name" htmlFor="settings-name">
          <Input
            id="settings-name"
            value={values.name}
            onChange={(e) => setForm({ ...values, name: e.target.value })}
          />
        </Field>
        <Field label="Industry" htmlFor="settings-industry">
          <Select
            id="settings-industry"
            value={values.industry}
            onChange={(e) => setForm({ ...values, industry: e.target.value })}
          >
            {industries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </Field>
        <Field label="Currency" htmlFor="settings-currency">
          <Input
            id="settings-currency"
            value={values.currency}
            onChange={(e) => setForm({ ...values, currency: e.target.value })}
          />
        </Field>
        <Field label="Locale" htmlFor="settings-locale">
          <Input
            id="settings-locale"
            value={values.locale}
            onChange={(e) => setForm({ ...values, locale: e.target.value })}
          />
        </Field>
        <Field label="Website" htmlFor="settings-website">
          <Input
            id="settings-website"
            value={values.website}
            onChange={(e) => setForm({ ...values, website: e.target.value })}
          />
        </Field>
        <Button type="submit">Save details</Button>
      </form>

      <section className="rounded-[16px] border border-line bg-surface p-5">
        <h2 className="text-xl">Reset session</h2>
        <p className="mt-2 text-sm text-slate">
          This removes business details, products, purchases, policies and cases stored
          in the current browser session.
        </p>
        {confirmReset ? (
          <div className="mt-4 flex gap-2">
            <Button
              variant="danger"
              onClick={() => {
                resetWorkspace();
                router.push("/get-started");
              }}
            >
              Confirm reset
            </Button>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <div className="mt-4">
            <Button variant="danger" onClick={() => setConfirmReset(true)}>
              Reset workspace
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
