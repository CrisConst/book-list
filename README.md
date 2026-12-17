# Book list

A small React app that shows a list of books. Each book has a title, an optional
description that can be shown or hidden, and an optional cover image. A button adds a new
book to the list.

## Getting started

You need Node 22.13 or later (or 24 and later).

```sh
npm ci
npm run dev
```

| Command              | What it does                                       |
| -------------------- | -------------------------------------------------- |
| `npm run dev`        | Starts the development server                      |
| `npm run check`      | Checks formatting, lint, types, tests and coverage |
| `npm run test:watch` | Runs the tests on every change                     |
| `npm run build`      | Type-checks and builds for production              |
| `npm run preview`    | Serves the production build locally                |

The mock books cover each case: a cover image, no image, a broken image and no description.

## Structure

```
src/features/books/
  components/
    BookLibrary/   Holds the state, the add button and the status message
    BookList/      Shows the books it is given, or a message when there are none
    BookItem/      Title, description, image and toggle
    BookCover/     Image, placeholder or "Image unavailable" message
  hooks/useBooks.ts            The in-memory list
  utils/getSafeImageUrl.ts     Decides which image URLs may load
  data/mockBooks.ts            Mock data
```

`BookItem` takes only `title`, `description` and `imageUrl`, so it can be used anywhere:

```tsx
<BookItem title="Emma" description="A matchmaker misreads everyone." />
```

## Decisions

- **State stays local.** Each item owns its toggle, and `useBooks` owns the list. An app
  this size does not need Redux or context. To load books from an API, change `useBooks`.
- **The add button adds a ready-made mock book.** The brief asks for a book to be added on
  click and does not mention a form.
- **Descriptions start visible**, because the brief says they are shown below the title.
- **Image errors are tracked by URL.** If a broken URL is replaced, the new image loads
  without an effect to reset the state.
- **Books get a generated id**, which is used as the React key. `crypto.randomUUID` needs
  HTTPS or localhost.

## Accessibility

The target is WCAG 2.2 AA.

- The toggle is a real button with `aria-expanded` and `aria-controls`. Its name includes
  the book title, so the buttons can be told apart out of context.
- Adding a book updates a status message that screen readers announce. Focus stays on the
  button.
- Focus is always visible, buttons are at least 44px high, and animation is turned off for
  people who prefer reduced motion.
- `axe` runs as part of the tests. The production build was also checked with `axe` in
  Chromium for contrast, and for overflow at 320px wide and at 200% text size.

It has not been tested by hand with a screen reader yet.

## Security

- React escapes all text, and lint blocks `dangerouslySetInnerHTML`.
- Only HTTPS and same-origin images load. Image requests do not send a referrer.
- The production build has a Content Security Policy that allows only its own scripts and
  styles. It is a `<meta>` tag, which cannot set `frame-ancestors`, so a real deployment
  should send the policy as an HTTP header.
- CI installs from the lockfile, runs `npm audit`, has read-only permissions and pins its
  actions to exact commits.

## Trade-offs

- Coverage must be 100%, excluding `main.tsx` and the mock data. That is reasonable for an
  app this small, but I would not use that threshold in a large codebase.
- ESLint is on version 9, which npm reports as no longer supported, because
  `eslint-plugin-jsx-a11y` does not support version 10 yet. TypeScript is on version 6
  because `typescript-eslint` does not support version 7 yet. Both are development tools
  and are not part of the production build.

## Next steps

- A form for entering a book, with validation
- Removing and editing books
- An end-to-end test in a real browser
