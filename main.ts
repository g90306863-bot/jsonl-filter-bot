// JSONL object filter: keep the lines of the input file that are JSON
// objects, byte for byte and in order, and drop every other line.
//
// A line ends at an LF (0x0A) and nowhere else: a CR is a byte of its line,
// a last line with no LF after it is still a line, and a file that ends
// with an LF has no further line after it. An empty file has no line and
// gets an empty answer file, which is still written.
//
// Whether a line is an object is decided by JSON.parse, which takes
// exactly what RFC 8259's grammar takes: the value must be an object,
// not an array and not null. A kept line is written as its original
// bytes plus one LF.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir: string = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName: string = readdirSync(inputDir).find((name) =>
  name.endsWith(".in"),
) as string;
const data: Buffer = readFileSync(join(inputDir, inputName));

const kept: Buffer[] = [];
const LF = 0x0a;
const CR = 0x0d;
const SPACE = 0x20;
const TAB = 0x09;
const OPEN_BRACE = 0x7b;

let start = 0;
while (start < data.length) {
  let end = data.indexOf(LF, start);
  if (end === -1) end = data.length;
  const line: Buffer = data.subarray(start, end);
  start = end + 1;

  // Only a line whose first non-whitespace byte is "{" can be an object.
  // JSON white space is space, tab and CR here (LF ends the line).
  let i = 0;
  while (i < line.length && (line[i] === SPACE || line[i] === TAB || line[i] === CR)) {
    i++;
  }
  if (i >= line.length || line[i] !== OPEN_BRACE) continue;

  let value: unknown;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    continue;
  }
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    kept.push(line, Buffer.from([LF]));
  }
}

mkdirSync(outputDir, { recursive: true });
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDir, outputName), Buffer.concat(kept));
