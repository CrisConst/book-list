import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BookItem } from './BookItem';

const description = 'A matchmaker misreads everyone, herself included.';

function getToggle(title = 'Emma') {
  return screen.getByRole('button', { name: `Description of ${title}` });
}

describe('BookItem', () => {
  it('shows the title, description and image', () => {
    render(
      <BookItem
        title="Emma"
        description={description}
        imageUrl="https://example.com/emma.jpg"
      />,
    );

    expect(screen.getByRole('heading', { name: 'Emma' })).toBeVisible();
    expect(screen.getByText(description)).toBeVisible();
    expect(screen.getByRole('img', { name: 'Cover of Emma' })).toBeVisible();
  });

  it('hides and shows the description when the toggle is clicked', async () => {
    const user = userEvent.setup();
    render(<BookItem title="Emma" description={description} />);
    expect(getToggle()).toHaveAttribute('aria-expanded', 'true');

    await user.click(getToggle());

    expect(screen.getByText(description)).not.toBeVisible();
    expect(getToggle()).toHaveAttribute('aria-expanded', 'false');

    await user.click(getToggle());

    expect(screen.getByText(description)).toBeVisible();
    expect(getToggle()).toHaveAttribute('aria-expanded', 'true');
  });

  it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
  ])('can be toggled with the %s key', async (_label, key) => {
    const user = userEvent.setup();
    render(<BookItem title="Emma" description={description} />);

    await user.tab();
    expect(getToggle()).toHaveFocus();
    await user.keyboard(key);

    expect(screen.getByText(description)).not.toBeVisible();
    expect(getToggle()).toHaveFocus();
  });

  it('starts its accessible name with the visible label, for speech input users', () => {
    render(<BookItem title="Emma" description={description} />);

    expect(getToggle()).toHaveAccessibleName('Description of Emma');
    expect(getToggle()).toHaveTextContent(/^Description$/);
  });

  it('links the toggle to the description it controls', () => {
    render(<BookItem title="Emma" description={description} />);

    expect(getToggle()).toHaveAttribute(
      'aria-controls',
      screen.getByText(description).id,
    );
  });

  it.each([undefined, '', '  '])(
    'shows a message and no toggle when the description is %j',
    (missingDescription) => {
      render(<BookItem title="Emma" description={missingDescription} />);

      expect(screen.getByText('No description available')).toBeVisible();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    },
  );

  it('toggles each item independently', async () => {
    const user = userEvent.setup();
    render(
      <>
        <BookItem title="Emma" description="First description" />
        <BookItem title="Dracula" description="Second description" />
      </>,
    );

    await user.click(getToggle('Emma'));

    expect(screen.getByText('First description')).not.toBeVisible();
    expect(screen.getByText('Second description')).toBeVisible();
  });

  it('shows HTML in the text as plain text', () => {
    const html = '<img src=x onerror="alert(1)">';
    render(<BookItem title={html} description={html} />);

    expect(screen.getAllByText(html)).toHaveLength(2);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
