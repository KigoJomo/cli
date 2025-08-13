import chalk from "chalk";
import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

const directInput = process.argv.slice(2).join(" ");

if (directInput) {
  printRainbowReverse(directInput);
  process.exit(0);
}

console.log("Type something to have it rainbow-reversed.\nCtrl-C to quit.");
rl.prompt();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (trimmed) printRainbowReverse(trimmed);
  rl.prompt();
});

function printRainbowReverse(str: string) {  
  const reversed = str.split('').reverse().join('');
  const colors = [chalk.red, chalk.blue, chalk.yellow, chalk.green, chalk.magenta, chalk.cyan];
  const out = reversed
    .split('')
    .map((c, i) => colors[i %  colors.length](c))
    .join('');
  console.log(out)
}
