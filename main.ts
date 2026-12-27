"use strict";

// One verdict per line: are its brackets balanced?
// Lines split on LF alone. Only () [] {} carry meaning; quotes,
// backslashes, angle brackets and look-alike Unicode are plain bytes.
// The input is read once, scanned as bytes with a flat stack (deep
// nests need no call stack), and the verdicts are written once.

const fs = require("node:fs");
const path = require("node:path");

// Byte -> kind: odd numbers open, the following even number closes.
const KIND = new Uint8Array(256);
KIND[40] = 1; // (
KIND[41] = 2; // )
KIND[91] = 3; // [
KIND[93] = 4; // ]
KIND[123] = 5; // {
KIND[125] = 6; // }

const LF = 10;
const TRUE_BYTES = [116, 114, 117, 101, LF];
const FALSE_BYTES = [102, 97, 108, 115, 101, LF];

function inputFile(folder) {
  const names = fs.readdirSync(folder);
  for (const name of names) {
    if (name.endsWith(".in")) return name;
  }
  return names[0];
}

function verdicts(data) {
  let lines = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) lines++;
  }
  if (data.length > 0 && data[data.length - 1] !== LF) lines++;

  const out = Buffer.allocUnsafe(lines * 6);
  const stack = new Uint8Array(1048576);
  let written = 0;
  let start = 0;

  for (let end = 0; end <= data.length; end++) {
    if (end < data.length && data[end] !== LF) continue;
    if (end === data.length && start === end) break;

    let depth = 0;
    let balanced = true;
    for (let i = start; i < end; i++) {
      const kind = KIND[data[i]];
      if (kind === 0) continue;
      if (kind % 2 === 1) {
        stack[depth++] = kind + 1;
      } else if (depth === 0 || stack[depth - 1] !== kind) {
        balanced = false;
        break;
      } else {
        depth--;
      }
    }
    if (depth !== 0) balanced = false;

    const word = balanced ? TRUE_BYTES : FALSE_BYTES;
    for (const byte of word) out[written++] = byte;
    start = end + 1;
  }
  return out.subarray(0, written);
}

function main() {
  const inFolder = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = inputFile(inFolder);
  const data = fs.readFileSync(path.join(inFolder, name));
  const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
  const result = verdicts(data);
  fs.writeFileSync(path.join(outFolder, outName), result);
}

main();
