"use client";

import { PDFDocument } from "pdf-lib";
import { useEffect, useState } from "react";

type PdfFile = { id: string; file: File };

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function MergePdf() {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  }, [downloadUrl]);

  function addFiles(selected: FileList | null) {
    setError("");
    setDownloadUrl("");
    if (!selected) return;
    const incoming = Array.from(selected);
    const valid = incoming.filter((file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"));
    if (valid.length !== incoming.length) setError("Only PDF files can be added. Non-PDF files were skipped.");
    const oversized = valid.filter((file) => file.size > 50 * 1024 * 1024);
    if (oversized.length) setError("Each PDF must be 50 MB or smaller. Oversized files were skipped.");
    const accepted = valid.filter((file) => file.size <= 50 * 1024 * 1024);
    setFiles((current) => {
      const combined = [...current, ...accepted.map((file) => ({ id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`, file }))];
      if (combined.length > 20) {
        setError("You can merge up to 20 PDFs at a time.");
        return combined.slice(0, 20);
      }
      return combined;
    });
  }

  function moveFile(index: number, direction: -1 | 1) {
    setFiles((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setDownloadUrl("");
  }

  function removeFile(id: string) {
    setFiles((current) => current.filter((item) => item.id !== id));
    setDownloadUrl("");
  }

  async function merge() {
    if (files.length < 2) {
      setError("Add at least two PDF files to merge.");
      return;
    }
    setBusy(true);
    setError("");
    setDownloadUrl("");
    try {
      const merged = await PDFDocument.create();
      for (const item of files) {
        const bytes = await item.file.arrayBuffer();
        const source = await PDFDocument.load(bytes, { ignoreEncryption: false });
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach((page) => merged.addPage(page));
      }
      const bytes = await merged.save();
      const safeBuffer = new ArrayBuffer(bytes.byteLength);
      new Uint8Array(safeBuffer).set(bytes);
      const blob = new Blob([safeBuffer], { type: "application/pdf" });
      setDownloadUrl(URL.createObjectURL(blob));
      setPageCount(merged.getPageCount());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not merge these PDFs. Check that they are valid and not password-protected.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="merge-panel" aria-label="Merge PDF files">
      <label className="upload-zone pdf-upload-zone">
        <input type="file" accept="application/pdf,.pdf" multiple onChange={(event) => { addFiles(event.target.files); event.currentTarget.value = ""; }} />
        <span className="upload-icon" aria-hidden="true">＋</span>
        <strong>Add PDF files</strong>
        <small>Select two or more PDFs · Up to 20 files · 50 MB each</small>
        <span className="upload-action">Browse PDFs</span>
      </label>

      {files.length > 0 && (
        <div className="pdf-file-list">
          <div className="pdf-list-heading"><strong>{files.length} PDF{files.length === 1 ? "" : "s"} selected</strong><button type="button" className="text-button" onClick={() => { setFiles([]); setDownloadUrl(""); setError(""); }}>Clear all</button></div>
          {files.map((item, index) => (
            <div className="pdf-file-row" key={item.id}>
              <span className="pdf-file-icon" aria-hidden="true">PDF</span>
              <span className="pdf-file-meta"><strong>{item.file.name}</strong><small>{formatBytes(item.file.size)}</small></span>
              <span className="pdf-order-controls">
                <button type="button" aria-label={`Move ${item.file.name} up`} disabled={index === 0} onClick={() => moveFile(index, -1)}>↑</button>
                <button type="button" aria-label={`Move ${item.file.name} down`} disabled={index === files.length - 1} onClick={() => moveFile(index, 1)}>↓</button>
                <button type="button" aria-label={`Remove ${item.file.name}`} onClick={() => removeFile(item.id)}>×</button>
              </span>
            </div>
          ))}
          <button className="primary-button compress-button" type="button" disabled={busy || files.length < 2} onClick={merge}>
            {busy ? "Merging PDFs…" : "Merge PDF files"} <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}

      {error && <p className="tool-error" role="alert">{error}</p>}
      {downloadUrl && (
        <div className="compression-result" aria-live="polite">
          <div className="result-heading"><div><span className="eyebrow">MERGE COMPLETE</span><h2>Your PDF is ready</h2></div><span className="saved-badge">{pageCount} pages</span></div>
          <p className="result-dimensions">{files.length} documents combined in the order shown above.</p>
          <a className="primary-button download-button" href={downloadUrl} download="orion13-merged.pdf">Download merged PDF <span aria-hidden="true">↓</span></a>
        </div>
      )}
      <p className="privacy-note"><span aria-hidden="true">▣</span> Your PDFs are processed on your device. They are not uploaded to our servers.</p>
    </section>
  );
}
