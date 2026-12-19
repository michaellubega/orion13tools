import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "All tools",
  description: "Browse the free online utilities planned for Orion13 Tools.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <div className="page-content listing-page">
      <div className="page-intro"><span className="eyebrow">THE TOOLBOX</span><h1>All tools</h1><p>Our collection is taking shape. Tools are marked clearly while they’re being built.</p></div>
      <div className="listing-grid">
        {tools.map((tool) => (
          <Link className="tool-card" href={`/tools/${tool.slug}`} key={tool.slug}>
            <div className="tool-card-top"><span className="tool-symbol" aria-hidden="true">✳</span><span className="tool-status">{tool.status === "live" ? "Available now" : tool.status === "building" ? "In development" : "Coming soon"}</span></div>
            <h2>{tool.name}</h2><p>{tool.description}</p><div className="tool-card-bottom"><span>{tool.category}</span><span aria-hidden="true">↗</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
