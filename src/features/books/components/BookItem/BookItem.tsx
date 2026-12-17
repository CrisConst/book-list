import { useId, useState } from 'react';
import { BookCover } from '../BookCover/BookCover';
import styles from './BookItem.module.css';

export interface BookItemProps {
  readonly title: string;
  readonly description?: string | undefined;
  readonly imageUrl?: string | undefined;
}

export function BookItem({ title, description, imageUrl }: BookItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const descriptionId = useId();

  const hasDescription = Boolean(description?.trim());

  return (
    <article className={styles.item}>
      <BookCover title={title} imageUrl={imageUrl} />

      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>

        {hasDescription ? (
          <>
            {/* The label stays the same in both states: aria-expanded conveys the change. */}
            <button
              type="button"
              className={styles.toggle}
              aria-label={`Description of ${title}`}
              aria-expanded={isExpanded}
              aria-controls={descriptionId}
              onClick={() => {
                setIsExpanded((current) => !current);
              }}
            >
              Description
            </button>
            {/* Hidden rather than removed, so aria-controls always points at an element. */}
            <p id={descriptionId} className={styles.description} hidden={!isExpanded}>
              {description}
            </p>
          </>
        ) : (
          <p className={styles.noDescription}>No description available</p>
        )}
      </div>
    </article>
  );
}
