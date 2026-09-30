// src/parser.ts

import { toObjectKey } from "./utils";

export interface ParsedData {
  [key: string]: string | ParsedData;
}

/**
 * Parses .txt file (as a string) from Fridge Tag into JSON object
 *
 * The JSON object is built in a single pass over the non-blank lines of the text input, tracking the open sections on a stack keyed by indentation. A line followed by a more-indented line opens a nested object; any other line is split into comma-separated `key: value` pairs on the innermost open section.
 *
 * @param text Fridge Tag .txt file contents
 * @returns JSON object where each indentation level in the .txt input has been converted into an object
 */
export function parseFTTextToJson(text: string): ParsedData {
  const root: ParsedData = {};
  const sections: { indent: number; data: ParsedData }[] = [{ indent: -1, data: root }];

  const lines = text.split('\n').filter(line => line.trim() !== '');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const indent = indentOf(line);

    // Close every section this line is not nested inside of
    while (indent <= sections[sections.length - 1].indent) {
      sections.pop();
    }
    const parent = sections[sections.length - 1].data;

    const nextIndent = i + 1 < lines.length ? indentOf(lines[i + 1]) : -1;
    if (nextIndent > indent) {
      // The next line is nested under this one, so this line is a section header
      const section: ParsedData = {};
      parent[toObjectKey(line)] = section;
      sections.push({ indent, data: section });
    } else {
      for (const pair of line.split(',')) {
        // Note some values have a colon in them (e.g. times), so split on the first colon only
        const [key, value = ''] = pair.split(/:(.*)/).map(part => part.trim());
        parent[key] = value;
      }
    }
  }

  return root;
}

function indentOf(line: string): number {
  return line.search(/\S/);
}
