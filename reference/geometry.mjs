export function blocked(x,z,obs,r=.45){return x<-220+r||x>220-r||z<-765+r||z>65-r||obs.some(o=>Math.abs(x-o.x)<o.w/2+r&&Math.abs(z-o.z)<o.d/2+r)}

export function sweep(x,z,dx,dz,obs,r=.45){let n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.15));for(let i=0;i<n;i++){let a=x+dx/n,b=z+dz/n;if(!blocked(a,z,obs,r))x=a;if(!blocked(x,b,obs,r))z=b}return [x,z]}

export function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}

export function clear(a,b,obs,r=.45){let n=Math.max(1,Math.ceil(dist(a,b)/.20));for(let i=0;i<=n;i++){let t=i/n;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,obs,r))return false}return true}
