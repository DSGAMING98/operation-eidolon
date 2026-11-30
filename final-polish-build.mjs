import {readFile,writeFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const edit=async(p,fn)=>{let s=await readFile(p,'utf8'),r=fn(s);assert.notEqual(r,s,'No changes: '+p);await writeFile(p,r);return r};
const req='if(!document.pointerLockElement)try{R.domElement.requestPointerLock()?.catch?.(()=>{})}catch{}';
let p=await edit('src/main.js',s=>{
 s=s.replace(/function begin\(d=diff\)\{/,'function begin(d=diff){'+req+';');
 s=s.replace(/function restore\(\)\{/,'function restore(){'+req+';');
 s=s.replace(/(function beginGateScene\(reason\)\{[^}]*?)if\(document.pointerLockElement\)document\.exitPointerLock\(\);/,'$1');
 s=s.replace("setStage(0);show('lock',true);","setStage(0);show('lock',!locked());if(!locked())lock();");
 return s;
});
assert(p.includes('function begin(d=diff){'+req));
for(let n=1;n<=3;n++){
 let p='src/chapter'+n+'.js';let s=await edit(p,s=>{
  // Cinematic mode blocks shooting and movement but no longer releases existing pointer capture.
  s=s.replace(/(function setState\(s\)\{[\s\S]*?)if\(document\.pointerLockElement\)document\.exitPointerLock\(\)/, "$1if(s!=='scene'&&document.pointerLockElement)document.exitPointerLock()");
  s=s.replace(/function start\(resume=false\)\{/,'function start(resume=false){'+req+';');
  s=s.replace(/(function setPlay\(\)\{[^}]*?show\('lock',!locked\(\)\);?)/,'$1;if(!locked())lock();');
  return s;
 });assert(s.includes("if(s!=='scene'&&document.pointerLockElement)document.exitPointerLock()"),'cinematic capture '+p);
}
const css='<style id="final-release-ui">#lock:not([hidden]){position:fixed!important;inset:auto!important;left:50%!important;top:64%!important;transform:translate(-50%,-50%)!important;width:auto!important;min-width:0!important;max-width:85vw!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;text-align:center!important;z-index:90!important}#lock h2,#lock small{display:none!important}#lock #capture{margin:0!important;padding:9px 14px!important;width:auto!important;min-width:0!important;background:#10171caa!important;border:1px solid #9d9d8b55!important;font-size:11px!important;letter-spacing:.12em!important}#lock b{font-size:11px;letter-spacing:.1em;color:#e9e4d6}#hud #objective{pointer-events:none}#menu .home-feature h1{letter-spacing:-.045em}</style>';
for(let p of ['index.html','chapter1.html','chapter2.html','chapter3.html','chapter4.html'])await edit(p,s=>s.replace(/RESUME MISSION|CLICK TO RESUME CONTROL|CLICK TO TAKE CONTROL/g,'CLICK TO AIM').replace('</head>',css+'</head>'));
await edit('index.html',s=>s.replace(/V2\.1\.2(?=<\/b>)/g,'V2.0 FINAL').replace('<title>OPERATION: EIDOLON</title>','<title>OPERATION: EIDOLON | Final Release</title>'));
console.log('PASS final polish: cinematic pointer capture retention, minimal fallback prompt, release branding');
