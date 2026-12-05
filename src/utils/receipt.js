// @ts-check
import { readFile } from 'node:fs/promises';
import { extractText } from 'unpdf';

/**
 * The text of a PDF file as a list of lines, all pages joined.
 * @param {string} path
 */
export async function readPdfLines(path) {
  const { text } = await extractText(new Uint8Array(await readFile(path)), { mergePages: true });
  return text.split('\n').map((line) => line.trim());
}
