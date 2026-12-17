import { useState } from 'react';
import { getSafeImageUrl } from '../../utils/getSafeImageUrl';
import styles from './BookCover.module.css';
import placeholderUrl from './placeholder.svg?no-inline';

interface BookCoverProps {
  readonly title: string;
  readonly imageUrl?: string | undefined;
}

export function BookCover({ title, imageUrl }: BookCoverProps) {
  const [failedUrl, setFailedUrl] = useState<string>();

  const trimmedUrl = imageUrl?.trim();

  if (!trimmedUrl) {
    return <img className={styles.cover} src={placeholderUrl} alt="" />;
  }

  const safeUrl = getSafeImageUrl(trimmedUrl);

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
