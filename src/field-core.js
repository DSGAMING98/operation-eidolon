export function pickupAmmo(current,kind,inventory,mag,reserve,capacity){let amount=capacity*2;if(current===kind)return{mag,reserve:Math.min(360,reserve+amount)};let old=inventory[kind]||{mag:capacity,reserve:0};inventory[kind]={mag:old.mag,reserve:Math.min(360,old.reserve+amount)};return{mag,reserve}}
export const corpsePose=f=>({roll:Math.min(1,Math.max(0,f))*Math.PI/2,y:.26*Math.min(1,Math.max(0,f))});
export const meleeReady=(now,next,healing)=>!healing&&now>=next;
