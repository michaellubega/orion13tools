# Merge PDF

## Purpose
Combine multiple PDF documents into one PDF in the browser without uploading files to a server.

## User flow
1. Select two or more PDF files.
2. Review the file list and reorder files with up/down controls.
3. Remove unwanted files or clear the list.
4. Merge and download `orion13-merged.pdf`.

## Limits and validation
- Minimum: 2 PDFs.
- Maximum: 20 PDFs per merge.
- Maximum file size: 50 MB per PDF.
- Non-PDF files are rejected.
- Invalid, damaged, unsupported, or password-protected documents display an error.

## Privacy
Uses pdf-lib in the browser. File bytes remain on the user's device and are not uploaded to Orion13 Tools.

## QA checklist
- [ ] Merge two PDFs and verify page order.
- [ ] Merge multiple PDFs and reorder before merging.
- [ ] Remove a file and verify it is excluded.
- [ ] Reject a non-PDF and an oversized file.
- [ ] Confirm error handling for invalid and encrypted PDFs.
- [ ] Verify download opens as a valid PDF.
- [ ] Test keyboard controls and narrow mobile layouts.
