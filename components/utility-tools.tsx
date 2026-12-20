"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

function Panel({ children }: { children: React.ReactNode }) {
  return <section className="merge-panel utility-panel">{children}</section>;
}
function ActionButton({ children, onClick, disabled = false }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return <button className="primary-button compress-button" type="button" onClick={onClick} disabled={disabled}>{children}</button>;
}

export function WordCounter() {
  const [value, setValue] = useState("");
  const words = value.trim() ? value.trim().split(/\s+/u).length : 0;
  const sentences = value.trim() ? (value.match(/[.!?]+(?=\s|$)/g) || []).length : 0;
  const paragraphs = value.trim() ? value.split(/\n\s*\n/u).filter((part) => part.trim()).length : 0;
  return <Panel>
    <label className="utility-label" htmlFor="word-text">Paste or type your text</label>
    <textarea id="word-text" className="utility-textarea" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Start typing or paste your text here…" rows={10} />
    <div className="utility-stats">
      <div><strong>{words.toLocaleString()}</strong><span>Words</span></div>
      <div><strong>{value.length.toLocaleString()}</strong><span>Characters</span></div>
      <div><strong>{value.replace(/\s/g, "").length.toLocaleString()}</strong><span>No spaces</span></div>
      <div><strong>{sentences.toLocaleString()}</strong><span>Sentences</span></div>
      <div><strong>{paragraphs.toLocaleString()}</strong><span>Paragraphs</span></div>
    </div>
    <button className="text-button" type="button" onClick={() => setValue("")}>Clear text</button>
  </Panel>;
}

export function JsonFormatter() {
  const [value, setValue] = useState('{"name":"Orion13","tools":["Image compressor","Merge PDF"]}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState("2");
  function format() {
    try { setOutput(JSON.stringify(JSON.parse(value), null, Number(indent))); setError(""); }
    catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Invalid JSON."); }
  }
  function minify() {
    try { setOutput(JSON.stringify(JSON.parse(value))); setError(""); }
    catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Invalid JSON."); }
  }
  async function copy() { if (output) await navigator.clipboard.writeText(output); }
  return <Panel>
    <label className="utility-label" htmlFor="json-input">JSON input</label>
    <textarea id="json-input" className="utility-textarea utility-code" value={value} onChange={(e) => { setValue(e.target.value); setOutput(""); setError(""); }} rows={10} spellCheck={false} />
    <div className="utility-inline-controls"><label>Indentation <select value={indent} onChange={(e) => setIndent(e.target.value)}><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="1">1 space</option></select></label><button type="button" className="secondary-button" onClick={minify}>Minify</button><ActionButton onClick={format}>Format JSON</ActionButton></div>
    {error && <p className="tool-error" role="alert">{error}</p>}
    {output && <div className="utility-output"><div className="pdf-list-heading"><strong>Valid JSON</strong><button className="text-button" type="button" onClick={copy}>Copy result</button></div><pre>{output}</pre></div>}
  </Panel>;
}

export function AgeCalculator() {
  const [birth, setBirth] = useState("");
  const [asOf, setAsOf] = useState(new Date().toISOString().slice(0, 10));
  const result = (() => {
    if (!birth || !asOf || birth > asOf) return null;
    const b = new Date(`${birth}T00:00:00`);
    const a = new Date(`${asOf}T00:00:00`);
    let years = a.getFullYear() - b.getFullYear();
    let months = a.getMonth() - b.getMonth();
    let days = a.getDate() - b.getDate();
    if (days < 0) { months--; days += new Date(a.getFullYear(), a.getMonth(), 0).getDate(); }
    if (months < 0) { years--; months += 12; }
    const totalDays = Math.floor((a.getTime() - b.getTime()) / 86400000);
    return { years, months, days, totalDays };
  })();
  return <Panel>
    <div className="utility-form-grid">
      <label>Date of birth<input type="date" value={birth} max={asOf} onChange={(e) => setBirth(e.target.value)} /></label>
      <label>Calculate age on<input type="date" value={asOf} min={birth || undefined} onChange={(e) => setAsOf(e.target.value)} /></label>
    </div>
    {birth && birth > asOf && <p className="tool-error">Date of birth must be earlier than the calculation date.</p>}
    {result && <div className="age-result"><span className="eyebrow">YOUR AGE</span><div className="age-main">{result.years} <small>years</small> {result.months} <small>months</small> {result.days} <small>days</small></div><p>{result.totalDays.toLocaleString()} total days lived</p></div>}
    {!birth && <p className="utility-hint">Enter your date of birth to calculate your age.</p>}
  </Panel>;
}

export function PercentageCalculator() {
  const [part, setPart] = useState("25");
  const [whole, setWhole] = useState("200");
  const [percent, setPercent] = useState("15");
  const [base, setBase] = useState("500");
  const [start, setStart] = useState("100");
  const [end, setEnd] = useState("125");
  const n = (s: string) => s.trim() === "" ? NaN : Number(s);
  const ratio = n(whole) !== 0 ? (n(part) / n(whole)) * 100 : NaN;
  const value = (n(percent) * n(base)) / 100;
  const change = n(start) !== 0 ? ((n(end) - n(start)) / Math.abs(n(start))) * 100 : NaN;
  const fmt = (v: number) => Number.isFinite(v) ? v.toLocaleString(undefined, { maximumFractionDigits: 4 }) : "—";
  return <Panel>
    <div className="calc-card"><h3>What percentage is one number of another?</h3><div className="utility-form-grid"><label>Part<input inputMode="decimal" value={part} onChange={(e) => setPart(e.target.value)} /></label><label>Whole<input inputMode="decimal" value={whole} onChange={(e) => setWhole(e.target.value)} /></label></div><p className="calc-answer">{fmt(ratio)}%</p></div>
    <div className="calc-card"><h3>Calculate a percentage of a number</h3><div className="utility-form-grid"><label>Percentage (%)<input inputMode="decimal" value={percent} onChange={(e) => setPercent(e.target.value)} /></label><label>Number<input inputMode="decimal" value={base} onChange={(e) => setBase(e.target.value)} /></label></div><p className="calc-answer">{fmt(value)}</p></div>
    <div className="calc-card"><h3>Percentage increase or decrease</h3><div className="utility-form-grid"><label>Starting value<input inputMode="decimal" value={start} onChange={(e) => setStart(e.target.value)} /></label><label>New value<input inputMode="decimal" value={end} onChange={(e) => setEnd(e.target.value)} /></label></div><p className="calc-answer">{fmt(change)}% <small>{Number.isFinite(change) ? change > 0 ? "increase" : change < 0 ? "decrease" : "no change" : ""}</small></p></div>
  </Panel>;
}

export function QrCodeGenerator() {
  const [value, setValue] = useState("https://orion13.us");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    if (!value.trim()) return;
    QRCode.toDataURL(value.trim(), { width: 640, margin: 2, errorCorrectionLevel: "M", color: { dark: "#111827", light: "#FFFFFF" } })
      .then((url) => { if (active) { setDataUrl(url); setError(""); } })
      .catch(() => { if (active) { setDataUrl(""); setError("Could not create a QR code from this content."); } });
    return () => { active = false; };
  }, [value]);
  return <Panel>
    <label className="utility-label" htmlFor="qr-value">Website link or text</label>
    <textarea id="qr-value" className="utility-textarea" rows={4} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter a website link or text…" />
    {value.trim() && error && <p className="tool-error" role="alert">{error}</p>}
    {value.trim() && dataUrl && <div className="qr-result"><img src={dataUrl} alt="Generated QR code" /><a className="primary-button download-button" href={dataUrl} download="orion13-qr-code.png">Download QR code ↓</a></div>}
    <p className="privacy-note">Your QR code is generated on this device. Your text or link is not uploaded.</p>
  </Panel>;
}

export function ImageResizer() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState("1200");
  const [height, setHeight] = useState("1200");
  const [keepRatio, setKeepRatio] = useState(true);
  const [aspectRatio, setAspectRatio] = useState(1);
  const [format, setFormat] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [quality, setQuality] = useState(85);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [actual, setActual] = useState("");
  useEffect(() => () => { if (output) URL.revokeObjectURL(output); }, [output]);
  function selectFile(next: File | null) {
    setFile(next); setOutput(""); setError(""); setActual("");
    if (!next) return;
    const url = URL.createObjectURL(next);
    const image = new Image();
    image.onload = () => { setWidth(String(image.naturalWidth)); setHeight(String(image.naturalHeight)); setAspectRatio(image.naturalWidth / image.naturalHeight); URL.revokeObjectURL(url); };
    image.onerror = () => { URL.revokeObjectURL(url); setError("This image could not be opened."); };
    image.src = url;
  }
  async function resize() {
    if (!file) { setError("Choose an image first."); return; }
    const w = Math.round(Number(width)), h = Math.round(Number(height));
    if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1 || w > 10000 || h > 10000 || w * h > 40000000) { setError("Enter dimensions from 1 to 10,000 pixels, with no more than 40 megapixels total."); return; }
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d"); if (!ctx) throw new Error("Your browser could not prepare this image.");
      if (format === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); }
      ctx.drawImage(bitmap, 0, 0, w, h); bitmap.close();
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error("Image export failed.")), format, quality / 100));
      if (output) URL.revokeObjectURL(output);
      setOutput(URL.createObjectURL(blob)); setActual(`${w} × ${h} px · ${(blob.size / 1024).toFixed(1)} KB`); setError("");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not resize this image."); }
  }
  return <Panel>
    <label className="utility-label" htmlFor="resize-file">Choose an image</label><input id="resize-file" className="utility-file-input" type="file" accept="image/*" onChange={(e) => selectFile(e.target.files?.[0] || null)} />
    {file && <><p className="utility-hint">{file.name}</p><div className="utility-form-grid"><label>Width (px)<input inputMode="numeric" value={width} onChange={(e) => { const next = e.target.value; setWidth(next); if (keepRatio && Number(next) > 0) setHeight(String(Math.max(1, Math.round(Number(next) / aspectRatio)))); setOutput(""); }} /></label><label>Height (px)<input inputMode="numeric" value={height} onChange={(e) => { const next = e.target.value; setHeight(next); if (keepRatio && Number(next) > 0) setWidth(String(Math.max(1, Math.round(Number(next) * aspectRatio)))); setOutput(""); }} /></label></div>
    <label className="utility-check"><input type="checkbox" checked={keepRatio} onChange={(e) => setKeepRatio(e.target.checked)} /> Keep aspect ratio</label>
    <div className="utility-inline-controls"><label>Output format<select value={format} onChange={(e) => setFormat(e.target.value as typeof format)}><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></label>{format !== "image/png" && <label>Quality: {quality}%<input type="range" min="10" max="100" value={quality} onChange={(e) => setQuality(Number(e.target.value))} /></label>}</div>
    <ActionButton onClick={resize}>Resize image</ActionButton></>}
    {error && <p className="tool-error" role="alert">{error}</p>}
    {output && <div className="qr-result"><img src={output} alt="Resized image preview" /><p className="utility-hint">{actual}</p><a className="primary-button download-button" href={output} download={`orion13-resized.${format === "image/jpeg" ? "jpg" : format === "image/png" ? "png" : "webp"}`}>Download image ↓</a></div>}
  </Panel>;
}
