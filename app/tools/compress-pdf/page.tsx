import type { Metadata } from "next";
import Link from "next/link";
import CompressPdf from "@/components/compress-pdf";

export const metadata: Metadata = {
  title: "Optimise PDF Online for Free",
  description: "Try a private, browser-based PDF optimisation pass. Compare the original and output sizes and download the result without uploading your file.",
  alternates: { canonical: "https://orion13.us/tools/tools/compress-pdf/" },
};

export default function CompressPdfPage() {
  return (
    <div className="page-content tool-page">
      <Link className="back-link" href="/tools">← All tools</Link>
      <header className="tool-page-heading">
        <span className="eyebrow">PDF & DOCUMENT TOOLS</span>
        <h1>Compress PDF</h1>
        <p>Try a lightweight PDF optimisation pass and compare the result before downloading.</p>
      </header>
      <CompressPdf />
      <section className="tool-explainer">
        <h2>How PDF optimisation works</h2>
        <ol>
          <li>Choose a PDF file up to 100 MB.</li>
          <li>Optimise the document in your browser.</li>
          <li>Compare the original and output sizes, then download the result.</li>
        </ol>
        <h2>A note about compression</h2>
        <p>This tool rewrites PDF structures and uses object streams. It does not downsample or recompress embedded images, so image-heavy or scanned PDFs may show little reduction or may even become larger. We show the actual result rather than promising a particular saving.</p>
      </section>
    </div>
  );
}
