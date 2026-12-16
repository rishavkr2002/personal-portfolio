export function resolvePublicAssetUrl(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = assetPath.startsWith('/')
    ? assetPath.slice(1)
    : assetPath;
  return `${normalizedBase}${normalizedPath}`;
}

export async function downloadResumePdf(
  assetPath: string,
  downloadFilename: string,
): Promise<void> {
  const url = resolvePublicAssetUrl(assetPath);
  const response = await fetch(url, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Resume request failed with status ${response.status}.`);
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('pdf')) {
    throw new Error('Server did not return a valid PDF document.');
  }

  const buffer = await response.arrayBuffer();
  const pdfBlob = new Blob([buffer], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(pdfBlob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = downloadFilename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 10000);
}
