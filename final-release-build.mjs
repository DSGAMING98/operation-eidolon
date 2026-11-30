import {readFile} from 'node:fs/promises';
// Reuse previously released licensed recordings rather than relying on expired CDN signatures.
const map=new Map(),base='https://operationeidolon.vercel.app/';
const configs={'prepare.mjs':'','completion-build.mjs':'audio/','chapter1-build.mjs':'audio/ch1-','finale-build.mjs':'audio/ch1-','chapter2-build.mjs':'audio/ch2-','chapter3-build.mjs':'audio/ch3-','submission-build.mjs':'audio/','city-life-build.mjs':'audio/radio-'};
for(let [p,prefix] of Object.entries(configs)){let s=await readFile(p,'utf8');for(let m of s.matchAll(/['"]([a-zA-Z0-9_./-]+)['"]\s*[:,]\s*['"](https:\/\/elevenlabsusercontent\.com\/[^'"]+)['"]/g)){let target=p==='prepare.mjs'?m[1]:prefix+m[1]+'.mp3';map.set(m[2],base+target)}}
let living=await readFile('living-build.mjs','utf8'),briefs=[...living.matchAll(/https:\/\/elevenlabsusercontent\.com\/[^'"]+/g)];briefs.forEach((m,i)=>map.set(m[0],base+'audio/ch'+(i+1)+'-faction'+(i+1)+'.mp3'));
const fetchReal=globalThis.fetch.bind(globalThis);globalThis.fetch=async(input,opts)=>{let u=typeof input==='string'?input:input?.url,fallback=map.get(u);if(fallback){try{let r=await fetchReal(fallback,opts);if(r.ok)return r}catch{}}return fetchReal(input,opts)};
await import('./chapter3-accept.mjs');
await import('./stabilization-build.mjs');
await import('./campaign-ux-build.mjs');
await import('./chapter4-build.mjs');
await import('./chapter4-media-build.mjs');
await import('./branding-build.mjs');
await import('./final-score-build.mjs');
await import('./final-polish-build.mjs');
