import axe from 'axe-core';
import { vi } from 'vitest';

/** Runs axe and returns readable violations, so a failing test says what is wrong. */
export async function getAccessibilityViolations(container: Element): Promise<string[]> {
  // axe probes canvas to detect icon fonts. jsdom has no canvas and would log a warning.
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

  const { violations } = await axe.run(container, {
    // jsdom has no layout, so contrast can't be measured here. It is checked in a browser.
    rules: { 'color-contrast': { enabled: false } },
  });

  return violations.flatMap(({ id, help, nodes }) =>
    nodes.map((node) => `${id}: ${help} (${node.html})`),
  );
}
