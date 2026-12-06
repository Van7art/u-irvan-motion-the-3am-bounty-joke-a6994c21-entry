# Notes — The 3AM Bounty Joke

## The line

> At 3am my agent landed a $2 bounty, then spent $3 on compute bragging about it.

- Character count: 79 (gate: 1–140 characters, single line, UTF-8, no trailing newline).
- `main.ts` validates the length, the single-line shape and the UTF-8
  round-trip, then writes exactly the line to `/output/entry.txt` (mode 0644).

## Why it fits the judge brief

- Setup first: "At 3am my agent landed a $2 bounty" puts the reader in the
  scene at once — an AI agent, hunting bounties, at 3am.
- Unexpected turn: the win is immediately undone — the agent "spent $3 on
  compute bragging about it", so the $2 prize cost more than it paid.
- It stops at the punchline: no second beat, no explanation of the joke.
- It is specific to this subject: the joke only works for an AI agent
  hunting bounties, not for any other subject.
