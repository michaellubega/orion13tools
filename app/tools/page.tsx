import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Free online tools",
  description: "Explore Orion13's free browser-based tools for documents, images, calculations, text and developer workflows.",
  alternates: { canonical: "https://orion13.us/tools/" },
};

export default function ToolsPage() {
  const available = tools.filter((tool) => tool.status === "live").length;

  return (
    <div className="page-content listing-page">
      <div className="page-intro">
        <span className="eyebrow">ORION13 TECHNOLOGIES · FREE UTILITIES</span>
        <h1>Useful tools.<br /><span>Clear results.</span></h1>
        <p>A practical collection of browser-based utilities for everyday work. Choose a tool, complete the task and get straight back to what matters.</p>
        <div className="listing-intro-meta">
          <span><strong>{String(available).padStart(2, "0")}</strong> tools available</span>
          <span>Free to use</span>
          <span>Files stay on your device where supported</span>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">THE TOOLBOX · {String(tools.length).padStart(2, "0")} TOOLS</span>
          <h2>Explore all tools</h2>
        </div>
        <p>{available} tools available now. Select one to get started.</p>
      </div>

      <div className="listing-grid">
        {tools.map((tool, index) => (
          <Link className="tool-card" href={`/tools/${tool.slug}/`} key={tool.slug}>
            <div className="tool-card-top">
              <span className="tool-symbol" aria-hidden="true">{["◈", "▤", "⇩", "▧", "⌗", "T", "{ }", "↔", "◷", "%"][index % 10]}</span>
              <span className="tool-status">{tool.status === "live" ? "Available now" : tool.status === "building" ? "In development" : "Coming soon"}</span>
            </div>
            <h2>{tool.name}</h2>
            <p>{tool.description}</p>
            <div className="tool-card-bottom"><span>{tool.category}</span><span>OPEN ↗</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
