export const SITE_ORIGIN = 'https://adambuilds.io';
export const SITE_NAME = 'AdamBuilds';
export const SITE_TITLE = 'AdamBuilds | AI Tools, Claude Skills & Vibe Coding';

const unlistedPaths = new Set([
  '/404',
  '/audit/prompts',
  '/coach/prompt',
  '/lantern/prompts',
  '/motion/skill',
  '/record-a-skill/toolkit',
  '/usage-bar/plugin',
  '/video/skill',
  '/workshop/pack',
]);

export function canonicalPath(pathname: string) {
  return '/' + pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
}

export function isIndexablePath(pathname: string) {
  return !unlistedPaths.has(pathname);
}
