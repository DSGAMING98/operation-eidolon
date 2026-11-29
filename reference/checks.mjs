import assert from 'node:assert/strict';
import { clear, sweep, dist } from './geometry.mjs';
import { planPath } from './navigation.mjs';
import { switchLoadout } from './inventory.mjs';
function runChecks(assert){const wall=[{x:0,z:0,w:12,d:3}];assert(!clear([0,10],[0,-10],wall),"wall blocks direct route");const p=planPath([0,10],[0,-10],wall);assert(p.length>1,"route detours");let prev=[0,10];for(let q of p){assert(clear(prev,q,wall,.52),"path segment clear");prev=q}assert(dist(p.at(-1),[0,-10])<.001,"goal reached");assert(sweep(0,3,0,-20,[{x:0,z:0,w:2,d:.2}])[1]>.5,"thin wall sweep");let inv={},cfg={carbine:{cap:30},smg:{cap:32}};let a=switchLoadout(inv,'carbine','smg',12,60,cfg);assert(a.mag===32,"slot initialization");let b=switchLoadout(inv,'smg','carbine',7,20,cfg);assert(b.mag===12&&b.reserve===60,"slot retention");return true}
runChecks(assert);
console.log('Reference checks passed.');
