"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function CompressPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [resultSize, setResultSize] = useState(0);
  const [pages, setPages] = useState(0);

  useEffect(() => () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  }, [downloadUrl]);

  function chooseFile(next: File | null) {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFile(next);
    setDownloadUrl("");
    setResultSize(0);
    setPages(0);
    setError("");
    if (next && next.size > 100 * 1024 * 1024) {
      setFile(null);
      setError("This file is larger than the 100 MB limit.");
    } else if (next && next.type !== "application/pdf" && !next.name.toLowerCase().endsWith(".pdf")) {
      setFile(null);
      setError("Choose a PDF document.");
    }
  }

  async function compress() {
    if (!file) { setError("Choose a PDF file first."); return; }
    setBusy(true);
    setError("");
    setDownloadUrl("");
    try {
      const sourceBytes = new Uint8Array(await file.arrayBuffer());
      const pdf = await PDFDocument.load(sourceBytes, { updateMetadata: false });
      const pageTotal = pdf.getPageCount();
      if (!pageTotal) throw new Error("This PDF does not contain any pages.");
      const compressedBytes = await pdf.save({ useObjectStreams: true, objectsPerTick: 50, updateFieldAppearances: false });
      const safeBuffer = new ArrayBuffer(compressedBytes.byteLength);
      new Uint8Array(safeBuffer).set(compressedBytes);
      const blob = new Blob([safeBuffer], { type: "application/pdf" });
      setDownloadUrl(URL.createObjectURL(blob));
      setResultSize(blob.size);
      setPages(pageTotal);
    } catch (cause) {
      setError(cause instanceof Error ? `Could not process this PDF: ${cause.message}` : "Could not process this PDF. It may be damaged or password-protected.");
    } finally {
      setBusy(false);
    }
  }

  const difference = file ? file.size - resultSize : 0;
  const percentage = file && file.size ? (difference / file.size) * 100 : 0;

  return (
    <section className="merge-panel" aria-label="Compress PDF file">
      <label className="upload-zone pdf-upload-zone">
        <input type="file" accept="application/pdf,.pdf" onChange={(event) => { chooseFile(event.target.files?.[0] || null); event.currentTarget.value = ""; }} />
        <span className="upload-icon" aria-hidden="true">＋</span>
        <strong>Choose a PDF file</strong>
        <small>One PDF · Up to 100 MB · Processed in your browser</small>
        <span className="upload-action">Browse PDF</span>
      </label>

      {file && <div className="pdf-file-list">
        <div className="pdf-list-heading"><strong>Selected PDF</strong><button type="button" className="text-button" onClick={() => chooseFile(null)}>Remove</button></div>
        <div className="pdf-file-row"><span className="pdf-file-icon">PDF</span><span className="pdf-file-meta"><strong>{file.name}</strong><small>{formatBytes(file.size)}</small></span></div>
        <p className="utility-hint">We’ll rewrite the PDF structure and use object streams. This can reduce some files, but it cannot reliably recompress images already embedded in a PDF.</p>
        <button className="primary-button compress-button" type="button" disabled={busy} onClick={compress}>{busy ? "Optimising PDF…" : "Optimise PDF"} <span aria-hidden="true">↗</span></button>
      </div>}

      {error && <p className="tool-error" role="alert">{error}</p>}
      {downloadUrl && file && <div className="compression-result" aria-live="polite">
        <div className="result-heading"><div><span className="eyebrow">OPTIMISATION COMPLETE</span><h2>Your PDF is ready</h2></div><span className={difference > 0 ? "saved-badge" : "saved-badge no-savings"}>{difference > 0 ? `${percentage.toFixed(1)}% smaller` : difference < 0 ? "Larger output" : "Same size"}</span></div>
        <div className="size-comparison"><div><small>Original</small><strong>{formatBytes(file.size)}</strong></div><span aria-hidden="true">→</span><div><small>Optimised</small><strong>{formatBytes(resultSize)}</strong></div></div>
        <p className="result-dimensions">{pages} pages · {difference > 0 ? `${formatBytes(difference)} saved` : difference < 0 ? `Output grew by ${formatBytes(Math.abs(difference))}` : "No size change"}. Results depend on the PDF’s contents.</p>
        <a className="primary-button download-button" href={downloadUrl} download={`orion13-optimised-${file.name.replace(/\.pdf$/i, "")}.pdf`}>Download PDF <span aria-hidden="true">↓</span></a>
      </div>}
      <p className="privacy-note"><span aria-hidden="true">▣</span> Your PDF is processed on this device and is not uploaded to our servers.</p>
    </section>
  );
}
