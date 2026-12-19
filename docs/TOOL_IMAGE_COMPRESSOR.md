# Image Compressor

- Formats accepted: JPG, PNG and WebP.
- Maximum input size: 20 MB.
- Processing: browser canvas; no file upload.
- Output: WebP, JPG or PNG.
- Controls: output format and quality for lossy formats.
- Results: output size, percentage reduction, dimensions and download.
- Validation: reject unsupported formats and oversized files; report decode and encoding errors.
- QA cases: transparent PNG converted to JPG uses a white background; verify WebP support and fallback error; verify output download on mobile browsers.
