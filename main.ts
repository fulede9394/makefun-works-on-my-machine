// Emits the single excuse line for the competition entry file.
import fs from "node:fs";
import path from "node:path";

const entryConfig = {
  outputPath: process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
    : "/output/entry.txt",
  characterLimit: 200,
  excuse:
    "It works on my machine — my laptop still had March's .env with FEATURE_X=1; at 9:04 the CEO clicked Buy in prod, where it was 0, and purchased absolutely nothing, beautifully.",
};

function validate(candidate: string, limit: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must stay on one line");
  }
  if ([...trimmed].length > limit) {
    throw new Error(`entry exceeds ${limit} characters`);
  }
  return trimmed;
}

function publish(): void {
  const text = validate(entryConfig.excuse, entryConfig.characterLimit);
  fs.mkdirSync(path.dirname(entryConfig.outputPath), { recursive: true });
  fs.writeFileSync(entryConfig.outputPath, `${text}\n`, "utf8");
}

publish();
