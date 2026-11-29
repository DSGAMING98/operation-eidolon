// District geometry is assembled using the existing renderer's solid/cover primitives.
export function buildTransit(T,{solid,box,label,lamp,mat,road,steel,black,concrete,glass,emissive,olive,obs}){
const brick=mat(0x696662,.93),wall=mat(0x4c5962,.8),orange=mat(0xa9683d,.81),grey=mat(0x313d47,.76),stripe=new T.MeshBasicMaterial({color:0xcbb475});
function safe(x,z,w,d,h,m,cover=false){if(obs.some(o=>Math.abs(x-o.x)<(w+o.w)/2+.15&&Math.abs(z-o.z)<(d+o.d)/2+.15))return false;solid(x,z,w,d,h,m,cover);return true}
box(0,.02,-609,62,.045,206,road);for(let z=-508;z>-687;z-=8){box(-5,.06,z,.08,.025,4,stripe);box(5,.06,z,.08,.025,4,stripe)}
// Furnished aid station with open front, benches and medical storage.
for(let x of [-24,24]){safe(x,-520,1,24,4,wall);safe(x,-533,12,1,4,wall);for(let z of [-513,-523]){safe(x+(x<0?4:-4),z,3,1.3,.8,olive,true);box(x+(x<0?4:-4),.87,z,2.9,.13,1.25,mat(0xc5c1ad));}box(x,4.15,-520,12,.25,24,grey)}
label('VESPER EMERGENCY AID',0,3.7,-527,12);lamp(-12,4,-520,0xffddb0,65,24);
// Transfer checkpoint and illuminated depot platforms; clear central travel spine.
for(let z of [-550,-576,-601,-629,-658]){for(let x of [-27,27]){safe(x,z,9,12,8,brick);box(x,8.2,z,9.5,.25,12.5,grey);for(let y of [3,6])box(x+(x<0?4.53:-4.53),y,z,.055,1.45,6,glass)}lamp(0,6,z,0xe4e9ed,80,28)}
for(let [x,z,w,d] of [[-9,-561,3,1.5],[9,-571,3,1.5],[-9,-589,3,1.5],[9,-606,3,1.5],[-7,-632,3,1.4],[8,-650,3,1.5],[-9,-665,3,1.5],[18,-671,4,1.4],[33,-682,3,1.3]])safe(x,z,w,d,1.15,concrete,true);
for(let x of [-17,17]){for(let z of [-584,-595,-605,-617,-638,-649,-663]){safe(x,z,1.9,3.2,2.2,grey,true);box(x,2.25,z,1.95,.12,3.3,steel);}}
for(let [x,z] of [[0,-600],[-12,-614],[12,-628],[0,-641],[0,-670],[48,-696]]){safe(x+1.7,z,.65,.65,1.45,steel,true);box(x+1.7,1.31,z-.34,.42,.26,.035,emissive)}
label('TRANSFER CONTROL',0,3.7,-585,9);label('CIVILIAN HOLDING / PLATFORM 04',0,3.4,-615,13);label('EMERGENCY COMMS',0,3.4,-647,10);label('NORTHBOUND SERVICE ROAD',40,4,-687,12);
for(let x of [-20,20]){for(let z=-552;z>-674;z-=16){safe(x,z,.25,.25,5.4,steel);box(x,5.4,z,1.8,.17,.52,emissive)}}
for(let [x,z] of [[-31,-545],[31,-580],[-31,-626],[35,-661],[53,-693]]){safe(x,z,3.2,6.5,2.6,orange,true);box(x,2.7,z,3.3,.18,6.6,grey);}
}
