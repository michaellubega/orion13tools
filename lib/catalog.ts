export type ToolStatus = "planned" | "building" | "live";
export type ToolItem = { name: string; description: string; category: string; slug: string; status: ToolStatus; tag?: string };
export const tools: ToolItem[] = [
  { name: "Image compressor", description: "Make image files smaller while keeping them clear.", category: "Images", slug: "image-compressor", status: "live", tag: "Popular" },
  { name: "Merge PDF", description: "Combine multiple PDF files into one document.", category: "PDF & documents", slug: "merge-pdf", status: "live" },
  { name: "Compress PDF", description: "Optimise PDF structure and compare the resulting file size.", category: "PDF & documents", slug: "compress-pdf", status: "live" },
  { name: "Image to PDF", description: "Turn one or more images into a PDF document.", category: "PDF & documents", slug: "image-to-pdf", status: "live" },
  { name: "QR code generator", description: "Create a QR code from a link or short text.", category: "Everyday tools", slug: "qr-code-generator", status: "live", tag: "Quick" },
  { name: "Word counter", description: "Count words, characters, sentences and paragraphs.", category: "Text", slug: "word-counter", status: "live" },
  { name: "JSON formatter", description: "Format and validate JSON with readable errors.", category: "Developer", slug: "json-formatter", status: "live" },
  { name: "Image resizer", description: "Resize images to the dimensions you need.", category: "Images", slug: "image-resizer", status: "live" },
  { name: "Age calculator", description: "Calculate age from a date of birth.", category: "Calculators", slug: "age-calculator", status: "live" },
  { name: "Percentage calculator", description: "Work out percentages, increases and decreases.", category: "Calculators", slug: "percentage-calculator", status: "live" },
];
export const categories = [
  { name: "PDF & documents", count: 3, icon: "▤", description: "Organise and convert documents." },
  { name: "Images", count: 2, icon: "▧", description: "Resize, convert and optimise images." },
  { name: "Text", count: 1, icon: "T", description: "Clean up and understand text." },
  { name: "Developer", count: 1, icon: "{ }", description: "Small utilities for everyday coding." },
  { name: "Calculators", count: 2, icon: "＋", description: "Get quick answers to common calculations." },
  { name: "Everyday tools", count: 1, icon: "⌁", description: "Handy tools for daily tasks." },
];
