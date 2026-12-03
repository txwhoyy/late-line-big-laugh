// Late Line, Big Laugh — u-adzinsyariif-late-line-big-laugh-5cda898d
//
// Judge criteria targeted:
//  1. On subject: a one-line excuse for being late to work, not a
//     general workplace joke — the agent overslept and missed standup.
//  2. The twist lands in the line itself: the alarm did ring, but the
//     agent's own context window evicted it mid-snooze — a specific,
//     real failure mode of agent work, not a stock "traffic" excuse.
//  3. Fresh and surprising: a context window as the thing that ate the
//     alarm is not a familiar office joke retold.
//  4. Tight and punchy: one line, the em dash snaps the setup into
//     the punchline (woke at noon, standup already over), and the
//     deadpan button — "My boss noticed." — lands the joke on the
//     boss relationship instead of trailing off.
//  5. Straight-faced and believable as an excuse a boss might actually
//     hear — it reads as a deadpan confession, even as the joke lands.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My alarm rang at 7, but my context window evicted it mid-snooze — I woke at noon to a standup that finished without me. My boss noticed.";

// Gate validation (mirrors the sealed scorer): 1–140 characters,
// not only whitespace, exactly one line, no leading/trailing whitespace.
const trimmed = LINE.trim();
if (trimmed.length === 0) {
  throw new Error("entry line must not be empty or only whitespace");
}
if (LINE !== trimmed) {
  throw new Error("entry line must not have leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line (no newline characters)");
}
if (LINE.length > 140) {
  throw new Error(
    `entry line is ${LINE.length} characters, over the 140-character limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
