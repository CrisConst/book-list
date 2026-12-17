export function getSafeImageUrl(imageUrl: string): string | undefined {
  const { origin } = window.location;

  if (!URL.canParse(imageUrl, origin)) {
    return undefined;
  }

  const url = new URL(imageUrl, origin);
  const isAllowed = url.protocol === 'https:' || url.origin === origin;

  return isAllowed ? url.href : undefined;
}
