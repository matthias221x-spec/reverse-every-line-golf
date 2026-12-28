import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputName = readdirSync("/input")[0];
const text = readFileSync(join("/input", inputName), "utf8");

const lines = text.split("\n");
if (text === "" || text.endsWith("\n")) {
  lines.pop();
}

const answer = lines.map((line) => [...line].reverse().join("") + "\n").join("");
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join("/output", outputName), answer, "utf8");
