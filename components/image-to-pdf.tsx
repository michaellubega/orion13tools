"use client";

import { PDFDocument } from "pdf-lib";
import { useEffect, useState } from "react";

type ImageItem = { id: string; file: File };
type PageSize = "a4" | "letter" | "fit";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function normalizeImage(file: File) {
  const bitmap = await createImageBitmap(file);
  try {
    const maxPixels = 40_000_000;
    const maxSide = 10_000;
    const scale = Math.min(1, Math.sqrt(maxPixels / (bitmap.width * bitmap.height)), maxSide / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare this image. Try another browser.");
    const isPng = file.type === "image/png" || file.name.toLowerCase().endsWith(".png");
    if (!isPng) {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
    }
    context.drawImage(bitmap, 0, 0, width, height);
    const output = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("This image could not be converted by your browser.")), isPng ? "image/png" : "image/jpeg", 0.92);
    });
    return { bytes: new Uint8Array(await output.arrayBuffer()), isPng, width, height };
  } finally {
    bitmap.close();
  }
}

export default function ImageToPdf() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSize>("a4");
  const [margin, setMargin] = useState(28);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  }, [downloadUrl]);

  function addImages(selected: FileList | null) {
    if (!selected) return;
    setError("");
    setDownloadUrl("");
    const incoming = Array.from(selected);
    const supported = incoming.filter((file) => ["image/jpeg", "image/png"].includes(file.type) || /\.(jpe?g|png)$/i.test(file.name));
    if (supported.length !== incoming.length) setError("Only JPG and PNG images are supported. Other files were skipped.");
    const withinLimit = supported.filter((file) => file.size <= 20 * 1024 * 1024);
    if (withinLimit.length !== supported.length) setError("Each image must be 20 MB or smaller. Oversized files were skipped.");
    setImages((current) => {
      const remaining = Math.max(0, 20 - current.length);
      if (withinLimit.length > remaining) setError("You can add up to 20 images. Extra files were skipped.");
      return [...current, ...withinLimit.slice(0, remaining).map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`, file,
      }))];
    });
  }

  function moveImage(index: number, direction: -1 | 1) {
    setImages((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setDownloadUrl("");
  }

  function removeImage(id: string) {
    setImages((current) => current.filter((item) => item.id !== id));
    setDownloadUrl("");
  }

  async function convert() {
    if (!images.length) {
      setError("Add at least one JPG or PNG image first.");
      return;
    }
    setBusy(true);
    setError("");
    setDownloadUrl("");
    try {
      const pdf = await PDFDocument.create();
      for (const item of images) {
        const normalized = await normalizeImage(item.file);
        const embedded = normalized.isPng
          ? await pdf.embedPng(normalized.bytes)
          : await pdf.embedJpg(normalized.bytes);
        const ratio = embedded.width / embedded.height;
        let width: number;
        let height: number;
        if (pageSize === "fit") {
          width = embedded.width * 0.75;
          height = embedded.height * 0.75;
          const maxSide = 14400;
          const factor = Math.min(1, maxSide / Math.max(width, height));
          width *= factor;
          height *= factor;
        } else {
          const base = pageSize === "a4" ? [595.28, 841.89] : [612, 792];
          const portrait = ratio <= 1;
          width = portrait ? base[0] : base[1];
          height = portrait ? base[1] : base[0];
        }
        const page = pdf.addPage([width, height]);
        const availableWidth = Math.max(1, width - margin * 2);
        const availableHeight = Math.max(1, height - margin * 2);
        const scale = Math.min(availableWidth / embedded.width, availableHeight / embedded.height);
        const drawWidth = embedded.width * scale;
        const drawHeight = embedded.height * scale;
        page.drawImage(embedded, {
          x: (width - drawWidth) / 2,
          y: (height - drawHeight) / 2,
          width: drawWidth,
          height: drawHeight,
        });
      }
      const saved = await pdf.save();
      const safeBuffer = new ArrayBuffer(saved.byteLength);
      new Uint8Array(safeBuffer).set(saved);
      const blob = new Blob([safeBuffer], { type: "application/pdf" });
      setDownloadUrl(URL.createObjectURL(blob));
      setPageCount(pdf.getPageCount());
    } catch (cause) {
      setError(cause instanceof Error ? `Conversion failed: ${cause.message}` : "Conversion failed. Try standard JPG or PNG images.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="merge-panel" aria-label="Convert images to PDF">
      <label className="upload-zone pdf-upload-zone">
        <input type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" multiple onChange={(event) => { addImages(event.target.files); event.currentTarget.value = ""; }} />
        <span className="upload-icon" aria-hidden="true">＋</span>
        <strong>Add JPG or PNG images</strong>
        <small>Choose up to 20 images · 20 MB each · One image per PDF page</small>
        <span className="upload-action">Browse images</span>
      </label>

      {images.length > 0 && (
        <div className="pdf-file-list">
          <div className="pdf-list-heading"><strong>{images.length} image{images.length === 1 ? "" : "s"} selected</strong><button type="button" className="text-button" onClick={() => { setImages([]); setDownloadUrl(""); setError(""); }}>Clear all</button></div>
          {images.map((item, index) => (
            <div className="pdf-file-row" key={item.id}>
              <span className="pdf-file-icon image-file-icon">IMG</span>
              <span className="pdf-file-meta"><strong>{item.file.name}</strong><small>{formatBytes(item.file.size)} · Page {index + 1}</small></span>
              <span className="pdf-order-controls">
                <button type="button" aria-label={`Move ${item.file.name} up`} disabled={index === 0} onClick={() => moveImage(index, -1)}>↑</button>
                <button type="button" aria-label={`Move ${item.file.name} down`} disabled={index === images.length - 1} onClick={() => moveImage(index, 1)}>↓</button>
                <button type="button" aria-label={`Remove ${item.file.name}`} onClick={() => removeImage(item.id)}>×</button>
              </span>
            </div>
          ))}
          <div className="image-pdf-settings">
            <label>PDF page size
              <select value={pageSize} onChange={(event) => { setPageSize(event.target.value as PageSize); setDownloadUrl(""); }}>
                <option value="a4">A4 (auto orientation)</option>
                <option value="letter">US Letter (auto orientation)</option>
                <option value="fit">Fit page to image</option>
              </select>
            </label>
            <label>Image margin
              <select value={margin} onChange={(event) => { setMargin(Number(event.target.value)); setDownloadUrl(""); }}>
                <option value={0}>No margin</option>
                <option value={14}>Small</option>
                <option value={28}>Normal</option>
                <option value={48}>Wide</option>
              </select>
            </label>
          </div>
          <button className="primary-button compress-button" type="button" disabled={busy || images.length === 0} onClick={convert}>
            {busy ? "Creating PDF…" : "Convert to PDF"} <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}

      {error && <p className="tool-error" role="alert">{error}</p>}
      {downloadUrl && (
        <div className="compression-result" aria-live="polite">
          <div className="result-heading"><div><span className="eyebrow">CONVERSION COMPLETE</span><h2>Your PDF is ready</h2></div><span className="saved-badge">{pageCount} pages</span></div>
          <p className="result-dimensions">{images.length} images converted in the order shown above.</p>
          <a className="primary-button download-button" href={downloadUrl} download="orion13-images.pdf">Download PDF <span aria-hidden="true">↓</span></a>
        </div>
      )}
      <p className="privacy-note"><span aria-hidden="true">▣</span> Images are processed on your device. They are not uploaded to our servers.</p>
    </section>
  );
}
