import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "All tools",
  description: "Browse 20 free online tools for PDFs, images, text, calculations, design and developer tasks.",
  alternates: { canonical: "https://orion13.us/tools/tools/" },
};

export default function ToolsPage() {
  return (
    <div className="page-content listing-page">
      <div className="page-intro"><span className="eyebrow">THE TOOLBOX</span><h1>All tools</h1><p>Explore the free tools available now. Choose a tool to get started.</p></div>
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
