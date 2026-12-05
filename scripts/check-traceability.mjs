// @ts-check
// Compares the written test cases (docs/TEST_CASES.md) with the tests Playwright finds,
// writes docs/TRACEABILITY.md and exits with code 1 when the two do not match.
// For every case it checks that the case has tests, that they are in the file the document
// names, that they carry the priority tag of the document, and that the @defect tag is used
// exactly where the document names a known defect.
// A case marked "written live in the recording" may have no test yet.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const CASES_FILE = 'docs/TEST_CASES.md';
const OUTPUT_FILE = 'docs/TRACEABILITY.md';
/** A case number at the very start of a heading or of a test title. */
const CASE_ID = /^TC-[A-Z]+-\d{2}(?= )/;

/**
 * @typedef {object} WrittenCase
 * @property {string} id
 * @property {string} title
 * @property {string} priority    P1, P2 or P3
 * @property {string[]} files     test files the document names
 * @property {string} knownDefect defect numbers the document names, or an empty text
 * @property {boolean} live       true when the case is written live in the recording
 */

/** @returns {WrittenCase[]} */
function readWrittenCases() {
  const sections = readFileSync(CASES_FILE, 'utf8').split(/^### /m).slice(1);
  return sections
    .filter((section) => CASE_ID.test(section))
    .map((section) => {
      const [heading] = section.split('\n');
      const id = (heading.match(CASE_ID) ?? [''])[0];
      /** @param {string} name */
      const valueOf = (name) => {
        const row = section.match(new RegExp(`^\\| ${name} +\\| (.+?) +\\|$`, 'm'));
        return row ? row[1] : '';
      };
      const automatedIn = valueOf('Automated in');
      return {
        id,
        title: heading.slice(id.length).trim(),
        priority: valueOf('Priority').split(' ')[0],
        files: [...automatedIn.matchAll(/`(tests\/[\w./-]+)`/g)].map((match) => match[1]),
        knownDefect: valueOf('Known defect'),
        live: /written live/i.test(automatedIn),
      };
    });
}

/**
 * Every test as Playwright lists it, one entry per test and browser project.
 * @returns {{ id: string, title: string, file: string, project: string, tags: string[] }[]}
 */
function listTests() {
  const output = execFileSync('npx', ['playwright', 'test', '--list', '--reporter=json'], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    shell: process.platform === 'win32',
  });
  const report = JSON.parse(output.slice(output.indexOf('{')));
  /** @type {{ id: string, title: string, file: string, project: string, tags: string[] }[]} */
  const tests = [];
  /** @param {any} suite */
  const walk = (suite) => {
    for (const child of suite.suites ?? []) walk(child);
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests) {
        tests.push({
          id: (spec.title.match(CASE_ID) ?? [''])[0],
          title: spec.title,
          file: `tests/${spec.file}`,
          project: test.projectName,
          tags: spec.tags ?? [],
        });
      }
    }
  };
  for (const suite of report.suites) walk(suite);
  return tests;
}

const cases = readWrittenCases();
const tests = listTests();
/** @type {string[]} */
const problems = [];

for (const test of tests.filter((t) => !cases.some((c) => c.id === t.id))) {
  problems.push(`Test without a written case: "${test.title}" in ${test.file}`);
}

const rows = cases.map((writtenCase) => {
  const own = tests.filter((test) => test.id === writtenCase.id);
  const titles = new Set(own.map((test) => test.title));
  const files = [...new Set(own.map((test) => test.file))].sort();
  const projects = [...new Set(own.map((test) => test.project))];
  const priorityTag = writtenCase.priority.toLowerCase();
  let status = 'Automated';

  if (own.length === 0 && writtenCase.live) {
    status = 'Written live in the recording';
  } else if (own.length === 0) {
    status = 'MISSING';
    problems.push(`Written case without a test: ${writtenCase.id} ${writtenCase.title}`);
  } else {
    if (files.join() !== [...writtenCase.files].sort().join()) {
      problems.push(
        `${writtenCase.id}: tests are in ${files.join(', ')}, the document names ${writtenCase.files.join(', ')}`,
      );
    }
    if (own.some((test) => !test.tags.includes(priorityTag))) {
      problems.push(
        `${writtenCase.id}: the document says ${writtenCase.priority}, but a test lacks the @${priorityTag} tag`,
      );
    }
    if (own.some((test) => test.tags.includes('defect')) !== Boolean(writtenCase.knownDefect)) {
      problems.push(
        `${writtenCase.id}: the @defect tag and the "Known defect" field of the document disagree`,
      );
    }
    if (writtenCase.knownDefect) status = `Automated, known defect ${writtenCase.knownDefect}`;
  }

  return `| ${writtenCase.id} | ${writtenCase.title} | ${writtenCase.priority} | ${titles.size} | ${
    projects.join(', ') || '-'
  } | ${files.map((file) => `\`${file}\``).join('<br>') || '-'} | ${status} |`;
});

const casesWithTests = cases.filter((c) => tests.some((t) => t.id === c.id)).length;
const document = `# Traceability

Generated by \`npm run trace:check\` from \`docs/TEST_CASES.md\` and the tests Playwright finds. Do not edit by hand.

- Written cases: ${cases.length}
- Cases with automated tests: ${casesWithTests}
- Cases written live in the recording: ${cases.filter((c) => c.live).length}
- Test runs per full run (all browsers): ${tests.length}
- Problems found: ${problems.length}

"Tests" counts the tests of a case, one per data row. "Browsers" lists where the tests are listed. A few are skipped at run time on some browsers, as their case says. "Known defect" names the defect the case proves, see \`docs/DEFECT_REPORT.md\`.

| Case | Title | Priority | Tests | Browsers | File | Status |
| --- | --- | --- | --- | --- | --- | --- |
${rows.join('\n')}
${problems.length ? `\n## Problems\n\n${problems.map((p) => `- ${p}`).join('\n')}\n` : ''}`;

writeFileSync(OUTPUT_FILE, document);
console.log(
  `${cases.length} written cases, ${casesWithTests} with tests, ${tests.length} test runs. ${OUTPUT_FILE} updated.`,
);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
