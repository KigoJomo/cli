import { createInterface } from "readline";
import { DictionaryResponse } from "./types";
import chalk from "chalk";

const enpoint = "https://api.dictionaryapi.dev/api/v2/entries/en";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

const directinput = process.argv.slice(2).join(" ");

if (directinput) {
  getMeaning(directinput);
  process.exit(0);
}

console.log("Type a word below to get it's meaning.\nCtrl-C to exit. ");
rl.prompt();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (trimmed) {
    getMeaning(trimmed);
  }
  rl.prompt();
});

async function getMeaning(word: string) {
  const url = `${enpoint}/${word}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const meaning: DictionaryResponse = await res.json();
    console.log(chalk.cyan(' * ', meaning[0].meanings[0].partOfSpeech));
    console.log('\t', meaning[0].meanings[0].definitions[0].definition);
  } catch (error) {
    console.error("Something went wrong", error);
  }
}
