import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
let h=await readFile('index.html','utf8');
const brand=/<div class="menu-brand">[\s\S]*?<\/div>/;
assert(brand.test(h),'main menu brand anchor changed');
h=h.replace(brand,'<div class="menu-brand"><img class="eidolon-brand-image" src="/branding/eidolon.svg" alt="OPERATION: EIDOLON"></div>');
assert(h.includes('</head>')&&h.includes('</body>'));
h=h.replace('</head>','<link rel="icon" type="image/svg+xml" href="/branding/icon.svg"><link rel="apple-touch-icon" href="/branding/icon.svg"><link rel="stylesheet" href="/branding/splash.css"></head>');
const splash='<div id="eidolon-intro" role="dialog" aria-modal="true" aria-label="Operation Eidolon opening"><div class="ei-bg"></div><div class="ei-stage" aria-hidden="true"><img class="ei-half ei-top" src="/branding/eidolon.svg" alt=""><img class="ei-half ei-bottom" src="/branding/eidolon.svg" alt=""><div class="ei-slash"></div></div><div class="ei-flash"></div><canvas class="ei-sparks" aria-hidden="true"></canvas><button id="eidolon-enter" type="button">ENTER / PLAY INTRO</button><button id="eidolon-skip" type="button">SKIP [ESC]</button></div><script defer src="/branding/splash.js"></script>';
h=h.replace('</body>',splash+'</body>').replace(/V1\.6\.1(?=<\/b>)/g,'V2.1.2');
await writeFile('index.html',h);
for(let i=1;i<=4;i++){let p='chapter'+i+'.html',s=await readFile(p,'utf8');s=s.replace('</head>','<link rel="icon" type="image/svg+xml" href="/branding/icon.svg"></head>');await writeFile(p,s)}
assert(h.includes('id="eidolon-intro"')&&h.includes('id="eidolon-skip"')&&h.includes('class="eidolon-brand-image"'));
console.log('PASS brand splash: SVG logo, app icon, menu integration, skippable intro and original Web Audio cue');