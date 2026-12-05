// @ts-check
import AxeBuilder from '@axe-core/playwright';

/** WCAG 2.2 levels A and AA, including the rules carried over from 2.0 and 2.1. */
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/**
 * Scans the current page with axe and attaches the violations to the report.
 * Returns one entry per rule that failed: the rule name and a line that reads well in a message.
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').TestInfo} testInfo
 */
export async function wcagViolations(page, testInfo) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  await testInfo.attach('axe-violations', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });
  return results.violations.map((violation) => ({
    rule: violation.id,
    summary: `${violation.id} (${violation.impact}): ${violation.nodes.length} element(s). ${violation.help}`,
  }));
}
