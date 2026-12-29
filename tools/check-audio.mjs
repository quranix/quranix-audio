// Checks that the manifest matches the audio files (names and sizes).
import { readFileSync, readdirSync, statSync } from "node:fs";

const dir = new URL("../audio/", import.meta.url);
const list = JSON.parse(readFileSync(new URL("surah-audio-manifest.json", dir), "utf8"));
const errors = [];

if (list.length !== 114) errors.push(`expected 114 entries, found ${list.length}`);
list.forEach((item, i) => {
  if (item.number !== i + 1) errors.push(`entry ${i + 1}: wrong number ${item.number}`);
  try {
    const size = statSync(new URL(encodeURIComponent(item.file), dir)).size;
    if (size !== item.bytes) errors.push(`${item.file}: manifest ${item.bytes}, file ${size}`);
  } catch {
    errors.push(`${item.file}: missing`);
  }
});

const listed = new Set(list.map((item) => item.file));
for (const name of readdirSync(dir)) {
  if (name.endsWith(".mp3") && !listed.has(name)) errors.push(`${name}: not in manifest`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${list.length} audio files`);
