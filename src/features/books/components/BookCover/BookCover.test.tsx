import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookCover } from './BookCover';
import placeholderUrl from './placeholder.svg?no-inline';

const coverUrl = 'https://example.com/emma.jpg';

describe('BookCover', () => {
  it('shows the image with a text alternative', () => {
    render(<BookCover title="Emma" imageUrl={coverUrl} />);

    expect(screen.getByRole('img', { name: 'Cover of Emma' })).toHaveAttribute(
      'src',
      coverUrl,
    );
  });

  it('does not send the page address to the image host', () => {
    render(<BookCover title="Emma" imageUrl={coverUrl} />);

    expect(screen.getByRole('img')).toHaveAttribute('referrerpolicy', 'no-referrer');
  });

  it.each([undefined, '', '  '])(
    'shows a decorative placeholder when the URL is %j',
    (imageUrl) => {
      render(<BookCover title="Emma" imageUrl={imageUrl} />);

      expect(screen.getByRole('presentation')).toHaveAttribute('src', placeholderUrl);
      expect(screen.queryByText('Image unavailable')).not.toBeInTheDocument();
    },
  );

  it('shows a message when the image fails to load', () => {
    render(<BookCover title="Emma" imageUrl={coverUrl} />);

    fireEvent.error(screen.getByRole('img'));

    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('shows a message and loads nothing when the URL is unsafe', () => {
    render(<BookCover title="Emma" imageUrl="javascript:alert(1)" />);

    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('tries again when a broken URL is replaced', () => {
    const { rerender } = render(<BookCover title="Emma" imageUrl={coverUrl} />);
    fireEvent.error(screen.getByRole('img'));

    rerender(<BookCover title="Emma" imageUrl="https://example.com/fixed.jpg" />);

    expect(screen.getByRole('img', { name: 'Cover of Emma' })).toHaveAttribute(
      'src',
      'https://example.com/fixed.jpg',
    );
  });
});
