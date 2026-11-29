import{blocked,clear,dist,sweep}from './chapter1-core.js';
export const BOSS_MAX=720;
export function bossPhase(t){let v=((t%11)+11)%11;return v<2.4?'pursue':v<3.6?'windup':v<4.1?'strike':v<5.6?'recover':v<6.8?'pulseWarn':v<7.15?'pulse':v<10.3?'exposed':'recover'}
export function bossDamage(hp,damage,phase,used,shotAlready){if(shotAlready||phase!=='exposed')return{hp,used};let d=Math.min(48,Math.max(0,damage),180-used);return{hp:Math.max(0,hp-d),used:used+d}}
export function attackCanHit({distance,range,visible,cover}){return distance<=range&&visible&&!cover}
// Bounded local A* search with obstacle clearance and no diagonal corner cutting.
export function planPath(start,goal,obs,r=.52,step=2){if(clear(start,goal,obs,r))return [goal];let ox=Math.floor((Math.min(start[0],goal[0])-26)/step)*step,oz=Math.floor((Math.min(start[1],goal[1])-26)/step)*step;let w=Math.min(100,Math.ceil((Math.max(start[0],goal[0])-ox+26)/step)+1),h=Math.min(100,Math.ceil((Math.max(start[1],goal[1])-oz+26)/step)+1);let point=i=>[ox+(i%w)*step,oz+Math.floor(i/w)*step];let mask=new Uint8Array(w*h);function free(i){if(i<0||i>=mask.length)return false;if(!mask[i])mask[i]=blocked(...point(i),obs,r)?2:1;return mask[i]===1}function nearest(p){let best=-1,d=Infinity;let gx=Math.round((p[0]-ox)/step),gz=Math.round((p[1]-oz)/step);for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){let x=gx+dx,z=gz+dz,i=z*w+x;if(x<0||x>=w||z<0||z>=h||!free(i))continue;let q=point(i),v=dist(p,q);if(v<d&&clear(p,q,obs,r)){best=i;d=v}}return best}let a=nearest(start),b=nearest(goal);if(a<0||b<0)return [];let cost=new Float32Array(mask.length).fill(Infinity),parent=new Int32Array(mask.length).fill(-1),done=new Uint8Array(mask.length),open=[[a,dist(point(a),goal)]];cost[a]=0;let budget=2500;while(open.length&&budget--){let k=0;for(let i=1;i<open.length;i++)if(open[i][1]<open[k][1])k=i;let [cur]=open.splice(k,1)[0];if(done[cur])continue;done[cur]=1;if(cur===b){let path=[goal];while(cur!==a&&cur>=0){path.push(point(cur));cur=parent[cur]}path.reverse();let reduced=[],prev=start;while(path.length){let j=path.length-1;while(j>0&&!clear(prev,path[j],obs,r))j--;let next=path[j];if(!clear(prev,next,obs,r))break;reduced.push(next);prev=next;path.splice(0,j+1)}return reduced}let x=cur%w,z=Math.floor(cur/w);for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let xx=x+dx,zz=z+dz,n=zz*w+xx;if(xx<0||xx>=w||zz<0||zz>=h||done[n]||!free(n))continue;if(dx&&dz&&(!free(z*w+xx)||!free(zz*w+x)))continue;if(!clear(point(cur),point(n),obs,r))continue;let c=cost[cur]+Math.hypot(dx,dz)*step;if(c<cost[n]){cost[n]=c;parent[n]=cur;open.push([n,c+dist(point(n),goal)])}}}return []}
export function nextPathPoint(path,pos){while(path.length&&dist(path[0],pos)<.9)path.shift();return path[0]||null}
export const CONTEXT=[
"Recon Seven disappeared after reporting a signal from the municipal hospital. Establish contact at the security post.",
"The evacuation street is held by unidentified armed personnel. Clear it so the transport route is open.",
"Mara's brother is missing with Recon Seven. The abandoned utility truck is the quickest way to the hospital.",
"The main route is sealed. Follow the marked evacuation road to the hospital service entrance.",
"The hospital perimeter is under lockdown. Clear the armed patrol before approaching the emergency ward.",
"The emergency doors and archive are offline. Restore the three isolated circuits to open access.",
"Restoring power triggered the security response. Keep the generator online until the system stabilizes.",
"The recon locator is transmitting from the ward. Find its wounded operator and learn what happened.",
"The survivor says the squad recorder contains their final transmission. Retrieve it before leaving.",
"The patrol is coming through the courtyard. Escort the injured soldier to the evacuation point and clear the route.",
"The extraction pilot is down. The roof aircraft is the only way to get the survivor out.",
"Command has marked a safe aerial corridor to the river. Fly through the beacons.",
"The landing team is at the river. Bring the helicopter down safely.",
"The eastern grid has failed. Get the survivor behind the reinforced shelter before investigating.",
"Something is emerging from the smoke. Locate the rupture without leaving the survivor exposed.",
"The Hollow is blocking the evacuation corridor. Survive its attacks, then strike the exposed core.",
"The creature is down, but Command has gone silent. Reach the emergency beacon and transmit the report."
];
