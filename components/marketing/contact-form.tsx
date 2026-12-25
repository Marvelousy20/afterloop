"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { contact, enquiryTopics } from "@/lib/config/contact";
import { site } from "@/lib/config/site";
import { isEmail, required } from "@/lib/validation";

type Errors = Partial<Record<"name" | "email" | "company" | "topic" | "message", string>>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const topicLabel = enquiryTopics.find((item) => item.value === topic)?.label ?? topic;

  const mailto = useMemo(() => {
    if (!contact.email || !draft) return null;
    return `mailto:${contact.email}?subject=${encodeURIComponent(`${site.name} ${topicLabel} enquiry`)}&body=${encodeURIComponent(draft)}`;
  }, [draft, topicLabel]);

  function validate(): Errors {
    const next: Errors = {};
    const nameError = required(name, "Name");
    const emailError = required(email, "Business email") ?? (isEmail(email) ? null : "Enter a valid business email.");
    const companyError = required(company, "Company");
    const topicError = required(topic, "Topic");
    const messageError = required(message, "Message");
    if (nameError) next.name = nameError;
    if (emailError) next.email = emailError;
    if (companyError) next.company = companyError;
    if (topicError) next.topic = topicError;
    if (messageError) next.message = messageError;
    return next;
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setCopied(false);
    if (Object.keys(next).length) return;
    setDraft(
      [
        `Name: ${name.trim()}`,
        `Business email: ${email.trim()}`,
        `Company: ${company.trim()}`,
        `Topic: ${topicLabel}`,
        "",
        message.trim(),
      ].join("\n"),
    );
  }

  async function copyDraft() {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Field label="Name" htmlFor="name" error={errors.name}>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </Field>
      <Field label="Business email" htmlFor="email" error={errors.email}>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
      </Field>
      <Field label="Company" htmlFor="company" error={errors.company}>
        <Input
          id="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          autoComplete="organization"
        />
      </Field>
      <Field label="Topic" htmlFor="topic" error={errors.topic}>
        <Select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">Select a topic</option>
          {enquiryTopics.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Message" htmlFor="message" error={errors.message}>
        <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} />
      </Field>
      <Button type="submit">Prepare enquiry</Button>
      {draft ? (
        <div className="rounded-[12px] border border-line bg-porcelain p-4">
          <p className="text-sm font-semibold">Enquiry draft</p>
          <p className="mt-1 text-sm text-slate">
            Open this draft in your email app to send it to {contact.email}. The
            form prepares the message; it does not send it.
          </p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-sm text-ink">{draft}</pre>
          <div className="mt-4 flex flex-wrap gap-3">
            {mailto ? (
              <a
                className="inline-flex min-h-11 items-center rounded-xl bg-violet px-4 text-sm font-semibold text-white"
                href={mailto}
              >
                Email {contact.email}
              </a>
            ) : null}
            <Button type="button" variant="secondary" onClick={copyDraft}>
              {copied ? "Copied" : "Copy enquiry"}
            </Button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
