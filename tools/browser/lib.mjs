// What the scripts in this folder share: a browser, wherever it is on this computer, and where the new game is. README.md has the list of them.
// Needs Chrome or Edge. CHROME_PATH says where it is if it isn't in one of the usual places, and GAME=<address of a folder>/ takes another copy of the game.

import { existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import original from 'puppeteer-core';

const { env } = process;
const USUAL = {
  win32: [env['ProgramFiles(x86)'], env.ProgramFiles, env.LOCALAPPDATA].flatMap((folder) => [`${folder}/Microsoft/Edge/Application/msedge.exe`, `${folder}/Google/Chrome/Application/chrome.exe`]),
  darwin: ['Google Chrome', 'Microsoft Edge', 'Chromium'].map((name) => `/Applications/${name}.app/Contents/MacOS/${name}`),
  linux: ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'].map((name) => `/usr/bin/${name}`),
};
const browser = env.CHROME_PATH ?? USUAL[process.platform]?.find((file) => existsSync(file));
// A computer in the cloud runs everything as root, and has no graphics card.
const more = process.platform === 'linux' ? [...(process.getuid() === 0 ? ['--no-sandbox'] : []), '--enable-unsafe-swiftshader'] : [];

export const puppeteer = {
  launch({ args = [], ...options } = {}) {
    if (!browser) throw new Error('There’s no Chrome or Edge in the usual places. Say where it is: CHROME_PATH=…');
    return original.launch({ executablePath: browser, headless: true, args: [...args, ...more], ...options });
  },
};
/** The new game, as an address that ends in a slash */
export const GAME = env.GAME ?? new URL('../../drafts/strangers-modes/', import.meta.url).href;
/** The same as a folder */
export const FOLDER = GAME.startsWith('file:') ? fileURLToPath(GAME) : `${dirname(dirname(dirname(fileURLToPath(import.meta.url))))}/drafts/strangers-modes/`;
