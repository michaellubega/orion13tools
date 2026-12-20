import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tools.filter((tool) => !["image-compressor", "merge-pdf", "image-to-pdf", "qr-code-generator", "word-counter", "json-formatter", "image-resizer", "age-calculator", "percentage-calculator", "compress-pdf"].includes(tool.slug)).map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) return { title: "Tool not found" };
  return {
    title: tool.name,
    description: tool.description,
    alternates: { canonical: `/tools/${tool.slug}` },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) notFound();

  return (
    <div className="page-content tool-placeholder">
      <Link className="back-link" href="/tools">← Back to all tools</Link>
      <div className="placeholder-panel">
        <span className="tool-symbol large-symbol" aria-hidden="true">✳</span>
        <span className="eyebrow">{tool.category.toUpperCase()}</span>
        <h1>{tool.name}</h1>
        <p>{tool.description}</p>
        <span className="coming-label">{tool.status === "building" ? "Currently in development" : "Coming soon"}</span>
        <p className="placeholder-note">We’re building and testing this tool before making it available. It will be free to use and won’t require an account.</p>
        <Link className="primary-button" href="/tools">Explore other tools <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
}
