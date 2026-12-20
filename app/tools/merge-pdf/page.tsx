import type { Metadata } from "next";
import Link from "next/link";
import MergePdf from "@/components/merge-pdf";

export const metadata: Metadata = {
  title: "Merge PDF Files Online for Free",
  description: "Combine multiple PDF files into one document in your browser. Arrange files, remove pages by source document order and download the merged PDF. No sign-up required.",
  alternates: { canonical: "https://orion13.us/tools/tools/merge-pdf/" },
};

export default function MergePdfPage() {
  return (
    <div className="page-content tool-page">
      <Link className="back-link" href="/tools">← All tools</Link>
      <header className="tool-page-heading">
        <span className="eyebrow">PDF & DOCUMENT TOOLS</span>
        <h1>Merge PDF</h1>
        <p>Bring multiple PDF documents together into one file. Arrange the order, remove files you don’t need and merge.</p>
      </header>
      <MergePdf />
      <section className="tool-explainer">
        <h2>How to merge PDF files</h2>
        <ol>
          <li>Add at least two PDF files from your device.</li>
          <li>Use the arrows to arrange the documents in the order you want.</li>
          <li>Select Merge PDF files and download your combined document.</li>
        </ol>
        <h2>Private PDF merging</h2>
        <p>PDFs are processed locally in your browser. Files are not sent to Orion13 Tools. Password-protected or damaged PDFs may not be supported.</p>
      </section>
    </div>
  );
}
