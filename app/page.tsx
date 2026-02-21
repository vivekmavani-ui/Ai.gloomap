"use client";

import { useMemo, useState } from "react";
import { BusinessInputForm } from "@/components/business-input-form";
import { SitemapEditor } from "@/components/sitemap-editor";
import { SitemapNode } from "@/types/sitemap";

export default function HomePage() {
  const [sitemap, setSitemap] = useState<SitemapNode | null>(null);
  const [status, setStatus] = useState<string>("");

  const exportJson = useMemo(() => (sitemap ? JSON.stringify(sitemap, null, 2) : ""), [sitemap]);

  async function saveProject() {
    if (!sitemap) return;

    const payload = {
      name: sitemap.title,
      sitemap,
      created_at: new Date().toISOString(),
    };

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json = await response.json();
    if (!response.ok) {
      setStatus(`Save failed: ${json.error}`);
      return;
    }

    setStatus(json.warning ?? "Project saved successfully.");
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">AI Visual Sitemap Builder</h1>
      <BusinessInputForm onGenerated={setSitemap} />

      {sitemap ? (
        <section className="space-y-4">
          <div className="flex gap-3">
            <button className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white" onClick={saveProject}>
              Save Project
            </button>
            <a
              className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white"
              href={`data:text/json;charset=utf-8,${encodeURIComponent(exportJson)}`}
              download="sitemap.json"
            >
              Export JSON
            </a>
          </div>

          {status ? <p className="text-sm text-slate-600">{status}</p> : null}

          <SitemapEditor sitemap={sitemap} onChange={setSitemap} />
        </section>
      ) : (
        <p className="text-slate-500">Fill the form to generate your initial sitemap.</p>
      )}
    </main>
  );
}
