"use client";

import { useEffect, useState } from "react";

type Format = "image/jpeg" | "image/webp" | "image/png";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<Format>("image/webp");
  const [quality, setQuality] = useState(0.78);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ url: string; size: number; width: number; height: number; name: string } | null>(null);

  useEffect(() => () => {
    if (result?.url) URL.revokeObjectURL(result.url);
  }, [result]);

  function chooseFile(next: File | undefined) {
    setError("");
    setResult(null);
    if (!next) { setFile(null); return; }
    if (!next.type.startsWith("image/") || !["image/jpeg", "image/png", "image/webp"].includes(next.type)) {
      setFile(null);
      setError("Choose a JPG, PNG or WebP image.");
      return;
    }
    if (next.size > 20 * 1024 * 1024) {
      setFile(null);
      setError("This image is larger than the 20 MB limit.");
      return;
    }
    setFile(next);
    if (next.type === "image/png") setFormat("image/webp");
  }

  async function compress() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const sourceUrl = URL.createObjectURL(file);
      const image = new Image();
      image.src = sourceUrl;
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("The image could not be opened. Try another file."));
      });
      URL.revokeObjectURL(sourceUrl);

      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Your browser could not prepare the image.");
      if (format === "image/jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      context.drawImage(image, 0, 0);
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((value) => value ? resolve(value) : reject(new Error("Compression failed. Try another format.")), format, quality);
      });
      const extension = format === "image/jpeg" ? "jpg" : format === "image/webp" ? "webp" : "png";
      const baseName = file.name.replace(/\.[^.]+$/, "");
      setResult({
        url: URL.createObjectURL(blob),
        size: blob.size,
        width: canvas.width,
        height: canvas.height,
        name: `${baseName}-compressed.${extension}`,
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong while compressing the image.");
    } finally {
      setBusy(false);
    }
  }

  const saved = file && result ? Math.max(0, Math.round((1 - result.size / file.size) * 100)) : 0;

  return (
    <section className="compressor-panel" aria-label="Image compression tool">
      <label className="upload-zone">
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => chooseFile(event.target.files?.[0])} />
        <span className="upload-icon" aria-hidden="true">↑</span>
        <strong>{file ? file.name : "Choose an image to compress"}</strong>
        <small>{file ? `${formatBytes(file.size)} · ${file.type.split("/")[1].toUpperCase()}` : "JPG, PNG or WebP · Up to 20 MB"}</small>
        <span className="upload-action">{file ? "Choose a different image" : "Browse files"}</span>
      </label>

      {file && (
        <div className="compressor-settings">
          <div className="setting-row">
            <label htmlFor="output-format">Output format</label>
            <select id="output-format" value={format} onChange={(event) => { setFormat(event.target.value as Format); setResult(null); }}>
              <option value="image/webp">WebP — smaller files</option>
              <option value="image/jpeg">JPG — widely compatible</option>
              <option value="image/png">PNG — lossless</option>
            </select>
          </div>
          {format !== "image/png" && (
            <div className="setting-row quality-setting">
              <label htmlFor="quality">Image quality <strong>{Math.round(quality * 100)}%</strong></label>
              <input id="quality" type="range" min="0.2" max="1" step="0.05" value={quality} onChange={(event) => { setQuality(Number(event.target.value)); setResult(null); }} />
              <small>Higher quality keeps more detail; lower quality usually creates a smaller file.</small>
            </div>
          )}
          <button className="primary-button compress-button" type="button" onClick={compress} disabled={busy}>
            {busy ? "Compressing…" : "Compress image"} <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}

      {error && <p className="tool-error" role="alert">{error}</p>}

      {result && file && (
        <div className="compression-result" aria-live="polite">
          <div className="result-heading"><div><span className="eyebrow">COMPRESSION COMPLETE</span><h2>Your image is ready</h2></div><span className="saved-badge">{saved}% smaller</span></div>
          <div className="size-comparison">
            <div><small>Original</small><strong>{formatBytes(file.size)}</strong></div>
            <span aria-hidden="true">→</span>
            <div><small>Compressed</small><strong>{formatBytes(result.size)}</strong></div>
          </div>
          <p className="result-dimensions">{result.width} × {result.height} pixels · Processed on your device</p>
          <a className="primary-button download-button" href={result.url} download={result.name}>Download compressed image <span aria-hidden="true">↓</span></a>
        </div>
      )}
      <p className="privacy-note"><span aria-hidden="true">▣</span> Your image stays on your device. It is not uploaded to our servers.</p>
    </section>
  );
}
