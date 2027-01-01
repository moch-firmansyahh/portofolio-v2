const ALLOWED_IMAGE_HOSTS = new Set([
  "images.unsplash.com",
  "opengraph.githubassets.com",
]);

/**
 * Memastikan URL eksternal hanya memakai protokol http: atau https:.
 * Mengembalikan null bila URL kosong, "#", atau berbahaya (mis. javascript:/data:).
 */
export function sanitizeExternalUrl(url?: string | null): string | null {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Memastikan src gambar hanya path lokal relatif (/...) atau URL https:
 * pada host yang diizinkan di next.config.ts.
 */
export function sanitizeImageSrc(
  src: string | null | undefined,
  fallback: string
): string {
  if (typeof src !== "string") return fallback;
  const trimmed = src.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" && ALLOWED_IMAGE_HOSTS.has(parsed.hostname)) {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}
