import { useState } from 'react';
import { getSafeImageUrl } from '../../utils/getSafeImageUrl';
import styles from './BookCover.module.css';

const PLACEHOLDER_URL = '/covers/placeholder.svg';

interface BookCoverProps {
  readonly title: string;
  readonly imageUrl?: string | undefined;
}

export function BookCover({ title, imageUrl }: BookCoverProps) {
  // Storing the URL that failed, not a boolean, lets a new URL load without a reset effect.
  const [failedUrl, setFailedUrl] = useState<string>();

  const hasImageUrl = Boolean(imageUrl?.trim());
  const safeUrl = getSafeImageUrl(imageUrl);

  if (!hasImageUrl) {
    // Decorative: there is no cover to describe, and the title is next to it.
    return <img className={styles.cover} src={PLACEHOLDER_URL} alt="" />;
  }

  if (!safeUrl || safeUrl === failedUrl) {
    return <p className={styles.message}>Image unavailable</p>;
  }

  return (
    <img
      className={styles.cover}
      src={safeUrl}
      alt={`Cover of ${title}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        setFailedUrl(safeUrl);
      }}
    />
  );
}
