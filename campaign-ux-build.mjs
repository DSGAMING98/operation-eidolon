import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {unlockedLevel,clearCampaign,installCampaignFlow} from './src/campaign-flow.js';
import assert from 'node:assert/strict';
const guard=n=>'<script>'+unlockedLevel.toString()+';'+clearCampaign.toString()+';('+installCampaignFlow.toString()+')('+n+');</script>';
const css='<style id="campaign-minimal-ui">'+
'#menu[data-later="true"] #continue{display:none!important}#menu [data-nav="loadCheckpoint"],#menu [data-nav="campaignProgress"],#menu [data-nav="equipment"],#menu [data-nav="exitPanel"],#menu .home-tabs [data-nav],#menu .home-footer,#menu .feature-number,#menu .feature-label,#menu .feature-footer{display:none!important}'+
'#hud #controls,#hud #missionBrief,#hud #mapLegend,#hud #slots,#hud #step,#hud .top>small,#hud #actName,#hud #hint,#missionScore,#prologueScore,#worldClock{display:none!important}'+
'#hud .top{max-width:min(440px,54vw);padding:10px 14px}#hud .top h2{font-size:clamp(15px,1.6vw,20px);margin:2px 0 4px}#hud #objective{max-width:min(480px,58vw)}#hud .radar{opacity:.9}#hud #mapMode{font-size:9px;letter-spacing:.08em}'+
'#result #replay{display:none!important}#menu .hero .foot{display:none!important}#menu .buttons:has(#continue:not([hidden])) #start{display:none!important}'+
'#credits .credit-names{display:grid;gap:10px;margin:24px 0;font-size:clamp(20px,2.5vw,32px);font-weight:650;letter-spacing:.025em;color:#eee9dd}#credits .credit-role{font-size:12px;letter-spacing:.12em;color:#c9b58a}#credits .credit-legal{font-size:11px;line-height:1.5;color:#a7afb8}#credits .credit-legal a{color:inherit}'+
'</style>';
const put=(s,a,b)=>{assert(s.includes(a),'Missing UI anchor: '+a);return s.replace(a,b)};
let h=await readFile('index.html','utf8');
h=h.replace(/<a\b[^>]*href=["']\/?chapter[123]\.html["'][^>]*>[\s\S]*?<\/a>/gi,'');
h=put(h,'<button onclick="location.href=\'/chapter1.html\'">Chapter I · The Last Transmission</button>','');
h=put(h,'<button onclick="location.href=\'/chapter1.html\'" class="secondary">CONTINUE TO CHAPTER I</button>','<button id="campaignNext" hidden>CONTINUE</button>');
h=put(h,'<button id="new">New Game / Prologue</button>','<button id="campaignResume" hidden>Continue</button><button id="new">New Game</button>');
h=h.replace(/<section id="credits"[\s\S]*?<\/section>/,'<section id="credits" class="panel" hidden><div class="tag">OPERATION / EIDOLON</div><h2>CREDITS</h2><div class="credit-role">DEVELOPED &amp; WRITTEN BY</div><div class="credit-names"><span>Prajwal C Pradhan</span><span>Nmagay D Wangchuk</span><span>MM Jagannath</span></div><p>Story · Game design · Development · Creative direction</p><p class="credit-legal">© 2026 EIDOLON creators. All rights reserved in original contributions.<br><a href="/third-party-notices.txt" target="_blank" rel="noopener">Third-party notices</a></p><button id="creditsClose">BACK</button></section>');
h=h.replace('TACTICAL MAP · M EXPAND','M · MAP').replace(/<title>[^<]*<\/title>/,'<title>OPERATION: EIDOLON</title>').replace(/V1\.5(?=<\/b>)/g,'V1.6.1');
h=put(h,'</head>',guard(0)+css+'</head>');await writeFile('index.html',h);
let s=await readFile('src/main.js','utf8');s=put(s,'function begin(d=diff){','function begin(d=diff){lastSave=null;');s=s.replace(/\.filter\((\w+)=>!\1\.hidden\)/g,(_m,v)=>'.filter('+v+'=>!'+v+'.hidden&&getComputedStyle('+v+').display!==\"none\")');await writeFile('src/main.js',s);
for(let n=1;n<=3;n++){
  let p='chapter'+n+'.html',h=await readFile(p,'utf8');
  h=put(h,'</head>',guard(n)+css+'</head>');
  h=h.replace(/START CHAPTER (?:III|II|I)/,'CONTINUE CAMPAIGN').replace('CONTINUE CHECKPOINT','RESUME CHECKPOINT').replace(/CONTINUE TO CHAPTER (?:III|II|I)/g,'CONTINUE');
  h=h.replace(/<p class="foot">[^<]*<\/p>/g,'');
  await writeFile(p,h);
}
await mkdir('public',{recursive:true});
await writeFile('public/third-party-notices.txt',await readFile('THIRD-PARTY-NOTICES.txt','utf8'));
assert(!/(?:href=["']\/?chapter[123]\.html|location\.href=['"]\/chapter[123]\.html)/i.test((await readFile('index.html','utf8')).replace(/<script>[\s\S]*?<\/script>/g,'')));
assert((await readFile('index.html','utf8')).includes('id="campaignNext" hidden'));
for(let n=1;n<3;n++){let h=await readFile('chapter'+n+'.html','utf8');assert(h.includes('id="chapter'+(n+1)+'Next"'));assert(h.includes('('+n+');</script>'))}
console.log('CAMPAIGN UX: linear unlocks, gated routes, resume, compact HUD and creator credits');
