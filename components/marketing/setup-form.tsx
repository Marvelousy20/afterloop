"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import type { WorkspaceState } from "@/lib/domain/types";
import { industries } from "@/lib/labels";
import { readSession, writeSession } from "@/lib/storage/session";
import { required } from "@/lib/validation";

const empty: WorkspaceState = {
  business: null,
  products: [],
  purchases: [],
  policies: [],
  cases: [],
};

export function SetupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<{ name?: string; industry?: string }>({});

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = {
      name: required(name, "Business name") ?? undefined,
      industry: required(industry, "Industry") ?? undefined,
    };
    setErrors(next);
    if (next.name || next.industry) return;
    const current = readSession<WorkspaceState>("workspace", empty);
    writeSession("workspace", {
      ...current,
      business: {
        name: name.trim(),
        industry,
        currency,
        locale,
        website: website.trim(),
      },
    });
    router.push("/workspace");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Field label="Business name" htmlFor="business-name" error={errors.name}>
        <Input id="business-name" value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label="Industry" htmlFor="industry" error={errors.industry}>
        <Select id="industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
          <option value="">Select an industry</option>
          {industries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Currency" htmlFor="currency">
          <Select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            {["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "INR", "AED"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </Field>
        <Field label="Locale" htmlFor="locale">
          <Select id="locale" value={locale} onChange={(e) => setLocale(e.target.value)}>
            <option value="en">English</option>
            <option value="en-GB">English (UK)</option>
            <option value="en-US">English (US)</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="es">Spanish</option>
          </Select>
        </Field>
      </div>
      <Field label="Website" htmlFor="website" hint="Optional">
        <Input id="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </Field>
      <Button type="submit">Open workspace</Button>
    </form>
  );
}
