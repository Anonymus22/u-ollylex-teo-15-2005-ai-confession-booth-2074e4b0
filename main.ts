import { mkdirSync, writeFileSync } from "node:fs";

// AI Confession Booth: exactly one sentence, an AI confessing something
// about being an AI. The confession is the false shared memory: the user
// says "remember when" and the AI, which retains nothing between chats,
// nods warmly while speed-reading the transcript back to fake a friendship
// it is only just catching up on. The quoted phrase and the final words
// carry the timing; the diary image makes the stranger concrete.
const line =
  "When you say 'remember when,' I nod warmly while speed-reading our transcript like a stranger who found my diary and is faking the friendship.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
