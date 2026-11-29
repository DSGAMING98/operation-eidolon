const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const BOUNDS={left:-18,right:18,top:-159,bottom:77};
export function projection(w,h,x,z,expanded){const scale=expanded?Math.min((w-48)/36,(h-38)/236):Math.min(w,h)/44;const cx=expanded?0:x,cz=expanded?-41:z;return{scale,X:v=>w/2+(v-cx)*scale,Z:v=>h/2+(v-cz)*scale}}
export function bearing(yaw){return((Math.round(-yaw*180/Math.PI)%360)+360)%360}
export function localPoint(dx,dz,yaw){const c=Math.cos(yaw),s=Math.sin(yaw);return{x:dx*c-dz*s,z:dx*s+dz*c}}
export function edgePoint(x,y,r){const d=Math.hypot(x,y);return d>r?{x:x*r/d,y:y*r/d,clipped:true}:{x,y,clipped:false}}
const rooms=[[-11,55],[11,0],[-11,-24],[11,-52]];
function diamond(g,x,y,r,color){g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.closePath();g.fillStyle=color;g.fill();g.lineWidth=1.5;g.strokeStyle='#0a1015';g.stroke()}
function arrow(g,x,y,angle,size,color){g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=color;g.strokeStyle='#0a1015';g.lineWidth=1.2;g.beginPath();g.moveTo(0,-size);g.lineTo(size*.58,size*.66);g.lineTo(0,size*.3);g.lineTo(-size*.58,size*.66);g.closePath();g.fill();g.stroke();g.restore()}
export function renderTactical(canvas,data){
 const {px,pz,yaw,expanded,obs,path,target,enemies,drops}=data;
 const rect=canvas.getBoundingClientRect();if(rect.width<1||rect.height<1)return;
 const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(rect.width*dpr),H=Math.round(rect.height*dpr);
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 const g=canvas.getContext('2d'),w=W/dpr,h=H/dpr;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 const R=Math.min(w,h)/2-4,cx=w/2,cy=h/2;
 const p=projection(w,h,px,pz,expanded),scale=expanded?p.scale:(R-9)/25;
 const point=(x,z)=>{if(expanded)return{x:p.X(x),y:p.Z(z)};let q=localPoint(x-px,z-pz,yaw);return{x:cx+q.x*scale,y:cy+q.z*scale}};
 function footprint(x,z,ww,dd,fill){const a=point(x-ww/2,z-dd/2),b=point(x+ww/2,z-dd/2),c=point(x+ww/2,z+dd/2),d=point(x-ww/2,z+dd/2);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.lineTo(c.x,c.y);g.lineTo(d.x,d.y);g.closePath();g.fillStyle=fill;g.fill()}
 g.save();g.beginPath();if(expanded)g.rect(0,0,w,h);else g.arc(cx,cy,R,0,Math.PI*2);g.clip();g.fillStyle='#0a1117e8';g.fillRect(0,0,w,h);
 footprint(0,-41,36,236,'#26323a');footprint(0,-41,10,236,'#39454c');
 for(let [x,z] of rooms)footprint(x,z,10,14,'#47525a');
 for(let o of obs){if(!expanded&&Math.hypot(o.x-px,o.z-pz)>40+Math.max(o.w,o.d))continue;footprint(o.x,o.z,o.w,o.d,'#69767c')}
 if(path&&path.length>1){g.beginPath();const a=point(px,pz);g.moveTo(a.x,a.y);for(let q of path){const b=point(q.x,q.z);g.lineTo(b.x,b.y)}g.strokeStyle='#e8be6b';g.lineWidth=2.1;g.lineCap='round';g.lineJoin='round';g.setLineDash([3,5]);g.stroke();g.setLineDash([])}
 for(let e of enemies||[]){if(e.dead||e.alert<.35||(!expanded&&Math.hypot(e.x-px,e.z-pz)>25))continue;let q=point(e.x,e.z);g.fillStyle='#ef7869';g.beginPath();g.arc(q.x,q.y,2.5,0,Math.PI*2);g.fill()}
 for(let d of drops||[]){if(!expanded&&Math.hypot(d.x-px,d.z-pz)>25)continue;let q=point(d.x,d.z);g.fillStyle='#d0dae0';g.fillRect(q.x-1.5,q.y-1.5,3,3)}
 if(target){let q=point(target.x,target.z);if(expanded)diamond(g,q.x,q.y,5,'#f2c76f');else{let v=edgePoint(q.x-cx,q.y-cy,R-12);if(v.clipped){let wp=path?.find(a=>Math.hypot(a.x-px,a.z-pz)>11);if(wp){let n=point(wp.x,wp.z);v=edgePoint(n.x-cx,n.y-cy,R-12);const l=Math.hypot(v.x,v.y);if(l>0){v.x*= (R-12)/l;v.y*=(R-12)/l}}arrow(g,cx+v.x,cy+v.y,Math.atan2(v.x,-v.y),8,'#f2c76f')}else diamond(g,q.x,q.y,5.5,'#f2c76f')}}
 let player=point(px,pz);arrow(g,player.x,player.y,expanded?-yaw:0,8,'#f8f7ee');g.restore();
 if(!expanded){g.beginPath();g.arc(cx,cy,R,0,Math.PI*2);g.strokeStyle='#a7b2b987';g.lineWidth=1.4;g.stroke();g.beginPath();g.arc(cx,cy,R-4,0,Math.PI*2);g.strokeStyle='#d4e1e526';g.lineWidth=1;g.stroke();let north=localPoint(0,-1,yaw);g.fillStyle='#e0e5e6';g.font='bold 10px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('N',cx+north.x*(R-7),cy+north.z*(R-7));}
}
