export function switchLoadout(inv,current,next,ammo,reserve,cfg){inv[current]={mag:ammo,reserve};if(!inv[next])inv[next]={mag:cfg[next].cap,reserve:next==='shotgun'?32:128};return inv[next]}
