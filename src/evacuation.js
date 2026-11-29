import{dist,clear,sweep,blocked}from'./chapter1-core.js';
export const ESCORT_ROUTE=[[80,-408],[80,-416],[80,-425],[80,-440],[80,-453],[80,-460]];
export const WARD_WALLS=[[71,-420,12,1.2,3.6],[89,-420,12,1.2,3.6]];
export function escortStep({pos,player,index,dt,obs,pace=3.8}){let gap=dist(pos,player),goal=ESCORT_ROUTE[Math.min(index,ESCORT_ROUTE.length-1)];if(gap>12)return {pos,index,gap,waiting:true,arrived:false};let d=dist(pos,goal);if(d<.65&&index<ESCORT_ROUTE.length-1){index++;goal=ESCORT_ROUTE[index];d=dist(pos,goal)}if(d<.65&&index===ESCORT_ROUTE.length-1)return{pos,index,gap,waiting:false,arrived:true};let step=Math.min(d,pace*dt),n=sweep(pos[0],pos[1],(goal[0]-pos[0])/Math.max(.001,d)*step,(goal[1]-pos[1])/Math.max(.001,d)*step,obs,.45);return {pos:n,index,gap,waiting:false,arrived:dist(n,ESCORT_ROUTE.at(-1))<.8&&index===ESCORT_ROUTE.length-1}}
export function rescueComplete({arrived,gapToRally,alive}){return arrived&&gapToRally<12&&alive===0}
export function routeCheck(obs){return ESCORT_ROUTE.slice(1).every((p,i)=>clear(ESCORT_ROUTE[i],p,obs,.46))}
