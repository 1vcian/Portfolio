#!/usr/bin/env node
// Refreshes GitHub star and fork counts in the LaTeX résumés and data/projects.ts
// right before CI compiles the PDFs and builds the static site (daily cron + push).
// Fails soft on network/API errors so deploys never break.

import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIVE_TEX_URL = "https://1vcian.me/resume_eng.tex";
const REPOS = [
  "1vcian/Vetro",
  "1vcian/Pokemon-TCGP-Card-Scanner",
  "marcelpanse/tcg-pocket-collection-tracker",
  "1vcian/fm",
];

async function fetchRepo(repo) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "1vcian-portfolio-stats",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
  if (!res.ok) throw new Error(`${repo}: HTTP ${res.status}`);
  const data = await res.json();
  if (typeof data.stargazers_count !== "number" || typeof data.forks_count !== "number") {
    throw new Error(`${repo}: unexpected payload`);
  }
  return { stars: data.stargazers_count, forks: data.forks_count };
}

function patchFile(relPath, replacers) {
  const full = path.join(root, relPath);
  let text = readFileSync(full, "utf8");
  const orig = text;
  for (const [re, out] of replacers) {
    if (!re.test(text)) {
      console.warn(`[stats] pattern not matched in ${relPath}: ${re}`);
      continue;
    }
    text = text.replace(re, out);
  }
  if (text !== orig) {
    writeFileSync(full, text);
    console.log(`[stats] updated ${relPath}`);
  } else {
    console.log(`[stats] unchanged ${relPath}`);
  }
}

async function main() {
  const stats = {};
  for (const repo of REPOS) {
    try {
      stats[repo] = await fetchRepo(repo);
      console.log(`[stats] ${repo}: ★ ${stats[repo].stars}, ${stats[repo].forks} forks`);
    } catch (err) {
      console.warn(`[stats] keeping existing values for ${repo}: ${err.message}`);
    }
  }

  const vetro = stats["1vcian/Vetro"];
  const card = stats["1vcian/Pokemon-TCGP-Card-Scanner"];
  const tracker = stats["marcelpanse/tcg-pocket-collection-tracker"];
  const fm = stats["1vcian/fm"];

  const texCommon = [];
  if (vetro) {
    texCommon.push([
      /(\\projectitem\{Vetro \[GitHub: \$\\star\$ )\d+(\]\})/,
      `$1${vetro.stars}$2`,
    ]);
  }
  if (card) {
    texCommon.push([
      /(\\projectitem\{Card Scanner \[GitHub: \$\\star\$ )\d+(\]\})/,
      `$1${card.stars}$2`,
    ]);
  }
  if (tracker) {
    texCommon.push([
      /(TCG Pocket Collection Tracker\}\s*\(\$\\star\$ \\textbf\{)\d+\+?(\}\))/,
      `$1${tracker.stars}$2`,
    ]);
  }

  const texEng = [...texCommon];
  const texIt = [...texCommon];
  if (fm) {
    texEng.push([
      /(\\projectitem\{ForgeMaster Calculator \\& Wiki \[GitHub: \$\\star\$ )\d+(, )\d+( forks\]\})/,
      `$1${fm.stars}$2${fm.forks}$3`,
    ]);
    texIt.push([
      /(\\projectitem\{ForgeMaster Calculator \\& Wiki \[GitHub: \$\\star\$ )\d+(, )\d+( fork\]\})/,
      `$1${fm.stars}$2${fm.forks}$3`,
    ]);
  }

  patchFile("resume/resume_eng.tex", texEng);
  patchFile("resume/resume_it.tex", texIt);

  const projectsReplacers = [];
  if (vetro) {
    projectsReplacers.push([
      /(title:\s*"Vetro"[\s\S]*?status:\s*\{\s*label:\s*"Live · ★ )\d+(")/,
      `$1${vetro.stars}$2`,
    ]);
  }
  if (fm) {
    projectsReplacers.push([
      /(slug:\s*"fm"[\s\S]*?status:\s*\{\s*label:\s*"Active · ★ )\d+(")/,
      `$1${fm.stars}$2`,
    ]);
    projectsReplacers.push([
      /(slug:\s*"fm"[\s\S]*?value:\s*")\d+( forks")/,
      `$1${fm.forks}$2`,
    ]);
  }
  if (card) {
    projectsReplacers.push([
      /(slug:\s*"cardscanner"[\s\S]*?status:\s*\{\s*label:\s*"Done · ★ )\d+(")/,
      `$1${card.stars}$2`,
    ]);
  }
  if (tracker) {
    projectsReplacers.push([
      /(TCG Pocket Collection Tracker\]\(https:\/\/github\.com\/marcelpanse\/tcg-pocket-collection-tracker\)\s*\(★ )\d+\+?(\))/,
      `$1${tracker.stars}$2`,
    ]);
  }
  patchFile("data/projects.ts", projectsReplacers);

  // For scheduled runs, check whether the refreshed résumé differs from the
  // currently deployed live copy so unchanged days skip LaTeX + Next.js build.
  let changed = true;
  if (process.env.GITHUB_EVENT_NAME === "schedule") {
    try {
      const liveRes = await fetch(LIVE_TEX_URL, { headers: { "User-Agent": "1vcian-portfolio-stats" } });
      if (liveRes.ok) {
        const liveTex = await liveRes.text();
        const freshTex = readFileSync(path.join(root, "resume/resume_eng.tex"), "utf8");
        changed = liveTex.trim() !== freshTex.trim();
        console.log(`[stats] compared with live ${LIVE_TEX_URL}: ${changed ? "CHANGED (rebuilding)" : "UNCHANGED (skipping build)"}`);
      }
    } catch (err) {
      console.warn(`[stats] could not compare with live résumé (${err.message}); rebuilding to be safe`);
    }
  }

  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `should_build=${changed}\n`);
  }
}

main();
