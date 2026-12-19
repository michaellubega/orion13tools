"use client";

import { useEffect, useState } from "react";

type Format = "image/jpeg" | "image/webp" | "image/png";
type Result = { url: string; size: number; width: number; height: number; name: string; mime: string };

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function extensionFor(file: File) {
  return file.name.split(".").pop()?.toLowerCase() ?? "";
}

function supportedImage(file: File) {
  const allowed = ["image/jpeg", "image/png", "image/webp"];
  const extensions = ["jpg", "jpeg", "png", "webp"];
  return allowed.includes(file.type) || (!file.type && extensions.includes(extensionFor(file)));
}

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<Format>("image/webp");
  const [quality, setQuality] = useState(0.78);
  const [maxDimension, setMaxDimension] = useState("1920");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => () => {
    if (result?.url) URL.revokeObjectURL(result.url);
  }, [result]);

  function chooseFile(next?: File) {
    setError("");
    setResult(null);
    if (!next) return;
    if (!supportedImage(next)) {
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
    setFormat(next.type === "image/png" ? "image/webp" : "image/webp");
  }

  async function compress() {
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    let sourceUrl = "";
    try {
      sourceUrl = URL.createObjectURL(file);
      const image = new Image();
      image.src = sourceUrl;
      await image.decode();
      const originalWidth = image.naturalWidth;
      const originalHeight = image.naturalHeight;
      if (!originalWidth || !originalHeight) throw new Error("This image has invalid dimensions.");
      if (originalWidth * originalHeight > 40_000_000) {
        throw new Error("This image is too large to process safely in your browser (over 40 megapixels).");
      }

      const limit = Number(maxDimension);
      const scale = limit > 0 ? Math.min(1, limit / Math.max(originalWidth, originalHeight)) : 1;
      const width = Math.max(1, Math.round(originalWidth * scale));
      const height = Math.max(1, Math.round(originalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Your browser could not prepare the image.");
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      if (format === "image/jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
      }
      context.drawImage(image, 0, 0, width, height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((value) => value ? resolve(value) : reject(new Error("The browser could not create the compressed image. Try another format.")), format, quality);
      });
      if (blob.type !== format) {
        throw new Error(`Your browser cannot export ${format === "image/webp" ? "WebP" : format === "image/jpeg" ? "JPG" : "PNG"} in this session. Choose another output format.`);
      }

      const extension = format === "image/jpeg" ? "jpg" : format === "image/webp" ? "webp" : "png";
      const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
      setResult({
        url: URL.createObjectURL(blob),
        size: blob.size,
        width,
        height,
        name: `${baseName}-compressed.${extension}`,
        mime: blob.type,
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong while compressing the image. Try another file.");
    } finally {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      setBusy(false);
    }
  }

  const saved = file && result ? Math.round((1 - result.size / file.size) * 100) : 0;
  const reduced = saved > 0;

  return (
    <section className="compressor-panel" aria-label="Image compression tool">
      <label className="upload-zone">
        <input type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" onChange={(event) => { chooseFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
        <span className="upload-icon" aria-hidden="true">↑</span>
        <strong>{file ? file.name : "Choose an image to compress"}</strong>
        <small>{file ? `${formatBytes(file.size)} · ${(file.type.split("/")[1] || extensionFor(file)).toUpperCase()}` : "JPG, PNG or WebP · Up to 20 MB"}</small>
        <span className="upload-action">{file ? "Choose a different image" : "Browse files"}</span>
      </label>

      {file && (
        <div className="compressor-settings">
          <div className="setting-row">
            <label htmlFor="output-format">Output format</label>
            <select id="output-format" value={format} onChange={(event) => { setFormat(event.target.value as Format); setResult(null); }}>
              <option value="image/webp">WebP — usually smallest</option>
              <option value="image/jpeg">JPG — widely compatible</option>
              <option value="image/png">PNG — lossless</option>
            </select>
          </div>
          <div className="setting-row">
            <label htmlFor="max-dimension">Maximum image dimension</label>
            <select id="max-dimension" value={maxDimension} onChange={(event) => { setMaxDimension(event.target.value); setResult(null); }}>
              <option value="0">Keep original dimensions</option>
              <option value="2560">2560 px — large screens</option>
              <option value="1920">1920 px — recommended</option>
              <option value="1280">1280 px — web</option>
              <option value="800">800 px — smaller images</option>
            </select>
            <small>Aspect ratio is preserved. Images smaller than the selected limit are not enlarged.</small>
          </div>
          {format !== "image/png" && (
            <div className="setting-row quality-setting">
              <label htmlFor="quality">Image quality <strong>{Math.round(quality * 100)}%</strong></label>
              <input id="quality" type="range" min="0.35" max="1" step="0.05" value={quality} onChange={(event) => { setQuality(Number(event.target.value)); setResult(null); }} />
              <small>Try 70–80% for a good balance between image detail and file size.</small>
            </div>
          )}
          <button className="primary-button compress-button" type="button" onClick={compress} disabled={busy}>
            {busy ? "Compressing image…" : "Compress image"} <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}

      {error && <p className="tool-error" role="alert">{error}</p>}

      {result && file && (
        <div className="compression-result" aria-live="polite">
          <div className="result-heading">
            <div><span className="eyebrow">COMPRESSION COMPLETE</span><h2>{reduced ? "Your image is smaller" : "Your image is ready"}</h2></div>
            <span className={reduced ? "saved-badge" : "saved-badge no-savings"}>{reduced ? `${saved}% smaller` : "Not smaller"}</span>
          </div>
          <div className="size-comparison">
            <div><small>Original</small><strong>{formatBytes(file.size)}</strong></div>
            <span aria-hidden="true">→</span>
            <div><small>New image</small><strong>{formatBytes(result.size)}</strong></div>
          </div>
          {!reduced && <p className="result-dimensions">This output is larger than the original. Try WebP, a lower quality setting or a smaller maximum dimension.</p>}
          <p className="result-dimensions">{result.width} × {result.height} pixels · {result.mime.split("/")[1].toUpperCase()} · Processed on your device</p>
          <img className="compressed-preview" src={result.url} alt="Preview of the compressed image" />
          <a className="primary-button download-button" href={result.url} download={result.name}>Download compressed image <span aria-hidden="true">↓</span></a>
        </div>
      )}
      <p className="privacy-note"><span aria-hidden="true">▣</span> Your image stays on your device. It is not uploaded to our servers.</p>
    </section>
  );
}
