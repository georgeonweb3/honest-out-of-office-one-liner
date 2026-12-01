// Honest-OOO entry: leaves one truthful auto-reply for the judge.
// Runs on Node 22 using only the standard library, fully offline.
// The gate takes UTF-8 text between 1 and 180 characters, never
// blank, so the program checks its constant, writes it, then reads
// the file back and checks the stored copy a second time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner: a dated return, a counted inbox, and a holiday
// needed from the first dozen messages waiting inside it.
const AUTO_REPLY =
  "Away until Monday the 9th. I will return rested, read 214 emails, and need a short holiday from the first 12.";

const MAXIMUM = 180;

// Code-point counting keeps the local measurement aligned with the
// gate even if the text ever gains a multi-unit character.
function tally(value: string): number {
  return Array.from(value).length;
}

// Any breach raises immediately; nothing invalid reaches the disk.
function screenReply(candidate: string): void {
  const size = tally(candidate);
  if (size === 0) {
    throw new Error("auto-reply has no characters");
  }
  if (size > MAXIMUM) {
    throw new Error(`auto-reply is ${size} characters, beyond ${MAXIMUM}`);
  }
  if (candidate.trim() === "") {
    throw new Error("auto-reply is blank");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("auto-reply must fit on one line");
  }
}

// The sandbox writes under /output; rehearsals redirect the folder.
function destinationFolder(): string {
  const chosen = process.env.MAKEFUN_OUTPUT_DIR;
  return chosen && chosen.length > 0 ? chosen : "/output";
}

function deliver(): void {
  screenReply(AUTO_REPLY);
  const folder = destinationFolder();
  mkdirSync(folder, { recursive: true });
  const path = join(folder, "entry.txt");
  writeFileSync(path, AUTO_REPLY, "utf8");
  // Verify the stored bytes equal the intended reply exactly, with
  // no added newline and no silent shortening along the way.
  const stored = readFileSync(path, "utf8");
  if (stored !== AUTO_REPLY) {
    throw new Error("stored auto-reply does not match the intended text");
  }
  screenReply(stored);
}

deliver();
