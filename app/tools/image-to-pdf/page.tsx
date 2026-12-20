import type { Metadata } from "next";
import Link from "next/link";
import ImageToPdf from "@/components/image-to-pdf";

export const metadata: Metadata = {
  title: "Convert JPG and PNG Images to PDF Online for Free",
  description: "Convert one or more JPG or PNG images into a PDF. Arrange pages, choose A4, Letter or image-fit sizing, and download privately in your browser.",
  alternates: { canonical: "https://orion13.us/tools/tools/image-to-pdf/" },
};

export default function ImageToPdfPage() {
  return (
    <div className="page-content tool-page">
      <Link className="back-link" href="/tools">← All tools</Link>
      <header className="tool-page-heading">
        <span className="eyebrow">PDF & DOCUMENT TOOLS</span>
        <h1>Image to PDF</h1>
        <p>Turn your JPG and PNG images into one PDF document. Arrange the page order, choose a page size and download your file.</p>
      </header>
      <ImageToPdf />
      <section className="tool-explainer">
        <h2>How to convert images to PDF</h2>
        <ol>
          <li>Add one or more JPG or PNG images from your device.</li>
          <li>Arrange the images in the order you want them to appear.</li>
          <li>Choose A4, US Letter or a page fitted to each image, then set the margin.</li>
          <li>Select Convert to PDF and download your document.</li>
        </ol>
        <h2>Private image conversion</h2>
        <p>Your images are processed locally in your browser and are not sent to Orion13 Tools. Each image becomes a separate PDF page. JPG and PNG formats are supported.</p>
      </section>
    </div>
  );
}
