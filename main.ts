// Funniest Autocorrect Fail.
// A program that prints one autocorrect disaster: a short text thread
// in which a phone keyboard ruins one word too many.
// One fixed message, no input, no clock, no randomness, no network,
// so every run prints exactly the same thread, byte for byte.

const THREAD = [
  "Mom: Honey, did you feed the dog?",
  "Me: Yes, I gave him his dinner.",
  "Autocorrect: Yes, I gave him his divorce.",
  "Mom: WHAT did you give the dog?",
  "Me: DINNER. Autocorrect, I swear.",
  "Autocorrect: Divorce papers printed. Good luck, buddy.",
  "Dog: [has left the chat]",
];

// Print the thread, one message per line.
console.log(THREAD.join("\n"));
