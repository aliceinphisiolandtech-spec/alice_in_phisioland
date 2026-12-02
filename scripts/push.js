// npm run push [-- "opis zmian"]
//
// Wypycha wszystko na main jednym poleceniem:
//   git add -A  ->  git commit --allow-empty -m "<opis>"  ->  git push origin main
//
// Bez opisu commit dostaje datę i godzinę. --allow-empty sprawia, że push
// przechodzi także wtedy, gdy nie ma nic nowego (np. żeby wymusić redeploy).

import { spawnSync } from "node:child_process";

const pad = (n) => String(n).padStart(2, "0");
const now = new Date();
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

const message = process.argv.slice(2).join(" ").trim() || `update ${stamp}`;

const steps = [
  ["add", "-A"],
  ["commit", "--allow-empty", "-m", message],
  ["push", "origin", "main"],
];

for (const args of steps) {
  console.log(`\n> git ${args.join(" ")}`);
  const { status, error } = spawnSync("git", args, { stdio: "inherit" });

  if (error || status !== 0) {
    console.error(`\nPrzerwano: "git ${args[0]}" nie powiódł się.`);
    process.exit(status || 1);
  }
}

console.log("\nGotowe — wypchnięte na origin/main.");
