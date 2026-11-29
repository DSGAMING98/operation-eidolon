export const SPECS={warden:{hp:560,shield:.12,expose:3.1,scale:1.8,name:'THE WARDEN'},seraph:{hp:690,shield:.05,expose:2.6,scale:1.48,name:'SERAPH'}};
export function choosePower(kind,d,visible,cycle,health){if(!visible)return 'reposition';if(kind==='warden')return d>15?'charge':cycle%2?'charge':'shock';return d<5?'dash':cycle%3===0?'dash':'arc'}
export function hurtBoss(hp,raw,exposed,spec){return Math.max(0,hp-Math.min(raw,100)*(exposed?1.45:spec.shield))}
export function routePolyline(start,target,obs,planner,clear){if(clear(start,target,obs,.5))return[start,target];let q=planner(start,target,obs,.5);return q&&q.length?[start,...q]:[]}
