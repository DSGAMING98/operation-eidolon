import{readFile,writeFile}from'node:fs/promises';await import('./acceptance-build.mjs');
let s=await readFile('src/main.js','utf8'),n=await readFile('src/navigation.js','utf8'),t=await readFile('test.mjs','utf8');
function edit(v,a,b){if(!v.includes(a))throw Error('gate clearance anchor missing '+a);return v.replace(a,b)}
// Relocate the central terminal BEFORE mesh-derived collision generation.
s=edit(s,'yard.updateMatrixWorld(true);\nconst derived=[];','const checkpointConsole=stations[8].g;let oldConsoleZ=checkpointConsole.position.z;checkpointConsole.position.x=4.6;stages[8].x=4.6;for(let o of obs){if(Math.abs(o.x)<.01&&Math.abs(o.z-oldConsoleZ)<.01&&Math.abs(o.w-1.25)<.02)o.x=4.6;}yard.updateMatrixWorld(true);\nconst derived=[];');
// Prevent incidental untracked decorative meshes in the authored gate lane.
s=edit(s,"console.info('EIDOLON backdrop clearance',backdropIntrusions.length,'removed');",`console.info('EIDOLON backdrop clearance',backdropIntrusions.length,'removed');
const gateLane={left:-2,right:2,front:stretch(-137),back:stretch(-156)};
const laneRemovals=[];yard.updateMatrixWorld(true);yard.traverse(o=>{if(!o.isMesh||o===gate)return;let b=new T.Box3().setFromObject(o);let w=b.max.x-b.min.x,d=b.max.z-b.min.z;if(b.max.y<.35||b.min.y>2.8||b.max.x<=gateLane.left||b.min.x>=gateLane.right||b.max.z<=gateLane.back||b.min.z>=gateLane.front||w>20||d>60)return;laneRemovals.push({o,x:(b.min.x+b.max.x)/2,z:(b.min.z+b.max.z)/2,w,d})});
for(let q of laneRemovals){q.o.parent.remove(q.o);let idx=occluders.indexOf(q.o);if(idx>=0)occluders.splice(idx,1);for(let i=obs.length-1;i>=0;i--){let o=obs[i];if(o!==gateObs&&Math.abs(o.x-q.x)<.20&&Math.abs(o.z-q.z)<.20&&Math.abs(o.w-q.w)<.25&&Math.abs(o.d-q.d)<.25)obs.splice(i,1)}}
const laneBlocked=obs.filter(o=>o!==gateObs&&Math.abs(o.x)<o.w/2+.5&&o.z+o.d/2>gateLane.back&&o.z-o.d/2<gateLane.front);
for(let o of laneBlocked){if(o.w<12&&o.d<8){let i=obs.indexOf(o);if(i>=0)obs.splice(i,1)}}
console.info('EIDOLON gate lane',JSON.stringify({front:gateLane.front,back:gateLane.back,removed:laneRemovals.length,remaining:obs.filter(o=>o!==gateObs&&Math.abs(o.x)<o.w/2+.48&&o.z+o.d/2>gateLane.back&&o.z-o.d/2<gateLane.front).length,route:route({x:0,z:gateLane.front},{x:0,z:stretch(-154)},obs.filter(o=>o!==gateObs)).length}));
`);
s=edit(s,"$('gateHint').textContent=stage===8?(alive()>0?'CHECKPOINT LOCKDOWN · '+alive()+' HOSTILES REMAIN':taskNear?'HOLD E / A TO ENTER ACCESS PIN':'APPROACH FRONT OF GATE CONSOLE'):'';","$('gateHint').textContent=stage===8?(alive()>0?'CHECKPOINT LOCKDOWN · '+alive()+' HOSTILES REMAIN':taskNear?'HOLD E / A TO ENTER ACCESS PIN':'APPROACH RIGHT-SIDE GATE CONSOLE'):'';");
s=edit(s,'yaw-=e.movementX*s;','yaw-=clamp(e.movementX,-120,120)*s;');
n=n.replace('hold E at the security console','hold E at the right-side security console');
await writeFile('src/main.js',s);await writeFile('src/navigation.js',n);console.log('CHECKPOINT CONSOLE RELOCATED AND EXIT LANE CLEARANCE APPLIED');