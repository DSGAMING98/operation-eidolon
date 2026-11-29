import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const put=(s,a,b)=>{assert(s.includes(a),'Missing finale anchor '+a);return s.replace(a,b)};
let h=await readFile('chapter3.html','utf8');h=put(h,'<a href="/">MAIN MENU</a></section>','<a id="chapter4Next" href="/chapter4.html" hidden>CONTINUE</a><a href="/">MAIN MENU</a></section>');await writeFile('chapter3.html',h);
let s=await readFile('src/chapter3.js','utf8');s=put(s,"show('retry',!ok);if(ok)try","show('retry',!ok);show('chapter4Next',ok);if(ok)try");s=put(s,"bandages,cascade}))","bandages,cascade,diff}))");await writeFile('src/chapter3.js',s);
let v=await readFile('vite.config.js','utf8');v=put(v,"chapter3:resolve(process.cwd(),'chapter3.html')","chapter3:resolve(process.cwd(),'chapter3.html'),chapter4:resolve(process.cwd(),'chapter4.html')");await writeFile('vite.config.js',v);
console.log('CHAPTER IV INTEGRATED: gated handoff, final boss, climax, epilogue, credits');
