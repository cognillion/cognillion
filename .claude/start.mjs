// Runs when Claude Code opens the project. A copy on another computer gets the project's name for its commits, and one in the cloud its packages too.

import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('..', import.meta.url));
const run = (command) => { try { return execSync(command, { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }).trim(); } catch (e) { return e.status === 1 ? '' : console.log(`${command}: ${String(e.stderr ?? e.message).trim().slice(0, 300)}`); } };

for (const [key, value] of [['user.name', 'cognillion'], ['user.email', '293381143+cognillion@users.noreply.github.com']]) if (run(`git config --local ${key}`) === '') run(`git config --local ${key} "${value}"`);
if (process.env.CLAUDE_CODE_REMOTE === 'true' && !existsSync(`${cwd}node_modules/puppeteer-core`)) run('npm ci --no-audit --no-fund');
// What really goes into a commit: a variable of the environment would win over the settings.
const author = (run('git var GIT_AUTHOR_IDENT') ?? '').replace(/ \d+ [+-]\d+$/, '');
console.log(/^cognillion <\d+\+cognillion@users\.noreply\.github\.com>$/.test(author) ? `Commits are made as ${author}.` : `STOP before committing: commits would be made as "${author}", not as cognillion. Set GIT_AUTHOR_NAME, GIT_AUTHOR_EMAIL, GIT_COMMITTER_NAME and GIT_COMMITTER_EMAIL first.`);
if (!existsSync(`${cwd}node_modules/wrangler`)) console.log('The packages are missing: run npm ci.');
