/**
 * Utility helpers to handle PDFs (Base64 data URIs, Blob URLs, Remote URLs)
 * reliably across all browsers without security blocks.
 */

// Cache of generated Blob URLs so we don't recreate them continuously
const blobUrlCache = new Map();

/**
 * Converts a Base64 data URI to a Blob URL that can be safely loaded into <iframe> / <object>,
 * opened in target="_blank", or downloaded without browser security blocks.
 */
export function getSafePdfUrl(pdfUrl) {
  if (!pdfUrl) return '';

  // If already an HTTP/HTTPS or Blob URL, return as-is
  if (pdfUrl.startsWith('http://') || pdfUrl.startsWith('https://') || pdfUrl.startsWith('blob:')) {
    return pdfUrl;
  }

  // If it's a data URI (e.g. data:application/pdf;base64,...)
  if (pdfUrl.startsWith('data:')) {
    if (blobUrlCache.has(pdfUrl)) {
      return blobUrlCache.get(pdfUrl);
    }

    try {
      const parts = pdfUrl.split(';base64,');
      const contentType = (parts[0] || '').replace('data:', '') || 'application/pdf';
      const rawBase64 = parts[1];
      if (!rawBase64) return pdfUrl;

      const byteCharacters = atob(rawBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: contentType });
      const blobUrl = URL.createObjectURL(blob);

      blobUrlCache.set(pdfUrl, blobUrl);
      return blobUrl;
    } catch (err) {
      console.warn('Failed to convert base64 to blob URL:', err);
      return pdfUrl;
    }
  }

  return pdfUrl;
}

/**
 * Safely downloads a PDF across desktop and mobile devices.
 */
export function downloadPdfFile(pdfUrl, filename = 'Recipe-Printable-Guide.pdf') {
  if (!pdfUrl) return;

  const safeUrl = getSafePdfUrl(pdfUrl);
  const cleanName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;

  const link = document.createElement('a');
  link.href = safeUrl;
  link.download = cleanName;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    if (document.body.contains(link)) {
      document.body.removeChild(link);
    }
  }, 100);
}

/**
 * Safely opens a PDF in a new browser tab without Chrome blocking data: URLs.
 */
export function openPdfInNewTab(pdfUrl) {
  if (!pdfUrl) return;
  const safeUrl = getSafePdfUrl(pdfUrl);
  window.open(safeUrl, '_blank', 'noopener,noreferrer');
}
