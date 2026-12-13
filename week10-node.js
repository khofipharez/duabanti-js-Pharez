import { readFile, writeFile } from "node:fs/promises";
import chalk from "chalk";
import { summarise } from "./week10-summary.js";

const raw = await readFile("input.json", "utf8");
const records = JSON.parse(raw);
const report = summarise(records);

await writeFile("report.txt", report, "utf8");

console.log(chalk.green("Wrote report.txt"), chalk.cyan(`(${records.length} records)`));