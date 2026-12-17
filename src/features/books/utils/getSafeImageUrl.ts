/**
 * Returns a normalised image URL, or undefined when it should not be loaded.
 *
 * Only HTTPS and same-origin URLs are allowed. That rules out `javascript:` and `data:`
 * URLs, as well as plain HTTP images from other sites.
 */
export function getSafeImageUrl(imageUrl: string | undefined): string | undefined {
  const trimmedUrl = imageUrl?.trim();

  if (!trimmedUrl) {
    return undefined;
  }

  const { origin } = window.location;

  if (!URL.canParse(trimmedUrl, origin)) {
    return undefined;
  }

  const url = new URL(trimmedUrl, origin);
  const isAllowed = url.protocol === 'https:' || url.origin === origin;

  return isAllowed ? url.href : undefined;
}
