# Implementation progress

Each stage ends with `npm run check` passing and one commit.

| Stage | Scope                                           | Status  | Tests |
| ----- | ----------------------------------------------- | ------- | ----- |
| 1     | Project setup: Vite, TypeScript, ESLint, Vitest | Done    | 1     |
| 2     | Book type, mock data, `useBooks` hook           | Done    | 6     |
| 3     | `BookCover` and image URL checks                | Done    | 28    |
| 4     | `BookItem` and description toggle               | Pending |       |
| 5     | `BookList`, `BookLibrary` and add button        | Pending |       |
| 6     | Styling and WCAG 2.2 AA                         | Pending |       |
| 7     | Security policy, CI, coverage threshold, README | Pending |       |

"Tests" is the running total after the stage.

## Decisions made along the way

- The add button adds the next mock book on each click. A form was left out because the
  brief does not ask for one.
- ESLint stays on 9.39.5, which npm marks as no longer supported, because
  `eslint-plugin-jsx-a11y` does not support ESLint 10 yet.
