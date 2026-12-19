"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { tools } from "@/lib/catalog";

export default function ToolFinder() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return tools;
    return tools.filter((tool) =>
      [tool.name, tool.description, tool.category].some((value) => value.toLowerCase().includes(normalized)),
    );
  }, [query]);

  return (
    <section className="tool-finder" id="tools" aria-labelledby="tools-heading">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE TOOLBOX</span>
          <h2 id="tools-heading">Find the right tool</h2>
          <p>Search the tools we’re preparing for launch.</p>
        </div>
        <Link className="text-link" href="/tools">View all tools <span aria-hidden="true">→</span></Link>
      </div>
      <label className="search-box">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <span className="sr-only">Search tools</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What do you need to do?" />
        <kbd>/</kbd>
      </label>
      <div className="tool-grid">
        {filtered.map((tool, index) => (
          <Link className="tool-card" href={`/tools/${tool.slug}`} key={tool.slug}>
            <div className="tool-card-top">
              <span className="tool-symbol" aria-hidden="true">{["◈", "▤", "⇩", "▧", "⌗", "T", "{ }", "↔", "◷", "%"][index % 10]}</span>
              {tool.tag ? <span className="tool-tag">{tool.tag}</span> : null}
            </div>
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <div className="tool-card-bottom">
              <span>{tool.category}</span>
              <span className="tool-status">{tool.status === "live" ? "Available now" : tool.status === "building" ? "In development" : "Coming soon"}</span>
            </div>
          </Link>
        ))}
        {filtered.length === 0 ? <div className="empty-search">No matching tools yet. Try a different search.</div> : null}
      </div>
    </section>
  );
}
