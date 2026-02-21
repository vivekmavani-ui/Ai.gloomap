"use client";

import { FormEvent, useState } from "react";
import { BusinessInput, SitemapNode, WebsiteGoal } from "@/types/sitemap";

const defaultValues: BusinessInput = {
  businessName: "",
  industry: "",
  services: "",
  targetAudience: "",
  country: "",
  websiteGoal: "Leads",
};

interface Props {
  onGenerated: (sitemap: SitemapNode) => void;
}

export function BusinessInputForm({ onGenerated }: Props) {
  const [values, setValues] = useState<BusinessInput>(defaultValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-sitemap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to generate sitemap");
      onGenerated(json.sitemap);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4 rounded-xl bg-white p-6 shadow" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold">Business Details</h2>
      <Input label="Business Name" value={values.businessName} onChange={(v) => setValues({ ...values, businessName: v })} />
      <Input label="Industry" value={values.industry} onChange={(v) => setValues({ ...values, industry: v })} />
      <TextArea label="Services" value={values.services} onChange={(v) => setValues({ ...values, services: v })} />
      <Input label="Target Audience" value={values.targetAudience} onChange={(v) => setValues({ ...values, targetAudience: v })} />
      <Input label="Country" value={values.country} onChange={(v) => setValues({ ...values, country: v })} />
      <label className="block text-sm font-medium text-slate-700">
        Website Goal
        <select
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          value={values.websiteGoal}
          onChange={(event) => setValues({ ...values, websiteGoal: event.target.value as WebsiteGoal })}
        >
          <option value="Leads">Leads</option>
          <option value="Sales">Sales</option>
          <option value="Portfolio">Portfolio</option>
        </select>
      </label>

      <button className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700" disabled={loading}>
        {loading ? "Generating..." : "Generate Sitemap"}
      </button>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input className="mt-1 w-full rounded-lg border border-slate-300 p-2" value={value} onChange={(e) => onChange(e.target.value)} required />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <textarea className="mt-1 w-full rounded-lg border border-slate-300 p-2" value={value} onChange={(e) => onChange(e.target.value)} rows={3} required />
    </label>
  );
}
