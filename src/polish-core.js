export const EXTRA_GUNS={pistol:{cap:15,rate:.27,damage:37,range:48,reload:1.35,family:'smg',reserve:75},marksman:{cap:12,rate:.48,damage:74,range:125,reload:2.1,family:'carbine',reserve:60},lmg:{cap:60,rate:.105,damage:29,range:95,reload:3.4,family:'carbine',reserve:180}};
export const scoreValue=(kills,objectives,intel=0)=>Math.max(0,kills)*100+Math.max(0,objectives)*250+Math.max(0,intel)*150;
export const shouldReload=(mag,reserve,reload)=>mag===0&&reserve>0&&!reload;
export const canAdvanceCombat=(alive)=>alive===0;
export const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
