// Builds assets/link-<slug>.svg: the contact buttons under the header.
// One SVG per button, because each one needs its own link in the README.
// Run: npm run links

import { mkdirSync, writeFileSync } from "node:fs";
import { siLeetcode } from "simple-icons";
import { C, MONO, cutPath, esc } from "./theme.mjs";

// 24x24 icons. Simple Icons no longer ships LinkedIn, so its path is inlined.
const ICONS = {
  globe: `<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12H22M12 2C6.5 8 6.5 16 12 22C17.5 16 17.5 8 12 2Z"/></g>`,
  linkedin: `<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,
  mail: `<g fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4H22V20H2Z"/><path d="M2 5L12 13L22 5"/></g>`,
  leetcode: `<path fill="currentColor" d="${siLeetcode.path}"/>`,
  file: `<g fill="none" stroke="currentColor" stroke-width="2"><path d="M4 2H14L20 8V22H4Z"/><path d="M14 2V8H20M8 13H16M8 17H16"/></g>`,
};

const LINKS = [
  { slug: "portfolio", label: "PORTFOLIO", icon: "globe" },
  { slug: "linkedin", label: "LINKEDIN", icon: "linkedin" },
  { slug: "email", label: "EMAIL", icon: "mail" },
  { slug: "leetcode", label: "LEETCODE", icon: "leetcode" },
  { slug: "resume", label: "RESUME", icon: "file", primary: true },
];

const W = 146;
const H = 40;
const GUTTER = 3; // transparent sides, so neighbouring buttons don't touch
const TOP = 12; // transparent space above, clear of the banner and of wrapped rows on mobile
const ICON = 15;
const GAP = 9;
const CHAR_W = 9;

function button({ label, icon, primary }) {
  const textW = label.length * CHAR_W;
  const x = (W - (ICON + GAP + textW)) / 2;
  const fg = primary ? C.arena : C.ink;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H + TOP}" viewBox="0 ${-TOP} ${W} ${H + TOP}" role="img" aria-label="${esc(label)}">
<path d="${cutPath(GUTTER + 0.75, 0.75, W - GUTTER * 2 - 1.5, H - 1.5, 10)}" fill="${primary ? C.forge : C.arena}" stroke="${primary ? C.forge : C.line}" stroke-width="1.5"/>
<g transform="translate(${x} ${(H - ICON) / 2}) scale(${ICON / 24})" color="${primary ? C.arena : C.forge}">${ICONS[icon]}</g>
<text x="${x + ICON + GAP}" y="${H / 2 + 4.5}" textLength="${textW}" font-family="${MONO}" font-size="12.5" font-weight="700" fill="${fg}">${esc(label)}</text>
</svg>
`;
}

mkdirSync("assets", { recursive: true });
for (const l of LINKS) writeFileSync(`assets/link-${l.slug}.svg`, button(l));
console.log(`wrote ${LINKS.length} link buttons`);
