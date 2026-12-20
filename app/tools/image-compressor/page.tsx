import type { Metadata } from "next";
import Link from "next/link";
import ImageCompressor from "@/components/image-compressor";

export const metadata: Metadata = {
  title: "Free Image Compressor",
  description: "Compress JPG, PNG and WebP images in your browser. Adjust quality, compare file sizes and download the smaller image. No sign-up required.",
  alternates: { canonical: "https://orion13.us/tools/tools/image-compressor/" },
};

export default function ImageCompressorPage() {
  return (
    <div className="page-content tool-page">
      <Link className="back-link" href="/tools">← All tools</Link>
      <header className="tool-page-heading">
        <span className="eyebrow">IMAGE TOOLS</span>
        <h1>Image compressor</h1>
        <p>Make your images smaller without unnecessary hassle. Choose a file, adjust the quality and download the compressed version.</p>
      </header>
      <ImageCompressor />
      <section className="tool-explainer">
        <h2>How to compress an image</h2>
        <ol>
          <li>Choose a JPG, PNG or WebP image from your device.</li>
          <li>Select an output format and adjust the quality if needed.</li>
          <li>Compress the image, compare the file sizes and download the result.</li>
        </ol>
        <h2>Private, browser-based compression</h2>
        <p>The image is processed in your browser. It is not sent to Orion13 Tools, so you can compress personal images without uploading them to a remote service.</p>
      </section>
    </div>
  );
}
