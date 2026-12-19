// Clones each repo in repos.json and runs the exact command its README gives a
// stranger. Writes RESULTS.md with the count. Nothing is installed on the repo side.
import { execSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const repos = JSON.parse(readFileSync(new URL('./repos.json', import.meta.url), 'utf8'));
const only = process.argv.slice(2);

function run(command, cwd) {
  try {
    const out = execSync(command, { cwd, stdio: 'pipe', timeout: 15 * 60 * 1000, encoding: 'utf8' });
    return { ok: true, tail: String(out).trim().split('\n').slice(-2).join(' | ') };
  } catch (error) {
    const out = `${error.stdout || ''}${error.stderr || ''}`.trim();
    return { ok: false, tail: out.split('\n').slice(-3).join(' | ') || String(error.message) };
  }
}

const results = [];
for (const repo of repos) {
  if (only.length && !only.includes(repo.name)) continue;
  const dir = mkdtempSync(join(tmpdir(), 'readme-check-'));
  const steps = [];
  let ok = true;
  let failed = null;
  const clone = run(`git clone --depth 1 https://github.com/${repo.name}.git "${dir}"`, process.cwd());
  steps.push({ command: 'git clone', ...clone });
  if (!clone.ok) {
    ok = false;
    failed = 'git clone';
  } else {
    for (const command of repo.steps) {
      const result = run(command, dir);
      steps.push({ command, ...result });
      if (!result.ok) {
        ok = false;
        failed = command;
        break;
      }
    }
  }
  rmSync(dir, { recursive: true, force: true });
  results.push({ name: repo.name, claim: repo.claim, ok, failed, steps });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${repo.name}${ok ? '' : `  (${failed})`}`);
}

const passed = results.filter((r) => r.ok).length;
const failedList = results.filter((r) => !r.ok);
const lines = [];
lines.push('# README check');
lines.push('');
lines.push(`Ran on ${new Date().toISOString().slice(0, 10)}: ${passed} of ${results.length} repos ran the exact command their README gives a stranger and it succeeded.`);
lines.push('');
lines.push('| repo | README claim | result |');
lines.push('| --- | --- | --- |');
for (const r of results) {
  lines.push(`| ${r.name} | ${r.claim} | ${r.ok ? 'pass' : `fail at \`${r.failed}\``} |`);
}
if (failedList.length) {
  lines.push('');
  lines.push('## What failed');
  for (const r of failedList) {
    const last = r.steps[r.steps.length - 1];
    lines.push(`- ${r.name}: \`${last.command}\` -> ${last.tail.slice(0, 200)}`);
  }
}
writeFileSync(new URL('./RESULTS.md', import.meta.url), `${lines.join('\n')}\n`);
writeFileSync(new URL('./results.json', import.meta.url), `${JSON.stringify({ at: new Date().toISOString(), passed, total: results.length, results }, null, 2)}\n`);
console.log(`\n${passed} of ${results.length} passed.`);
