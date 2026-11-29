export const stretch=z=>76+(z-76)*1.25;
export const MIN_Z=-217;
export const ENCOUNTERS={
1:{event:'RADIO INTERCEPTION',points:[[-5,37,'carbine'],[5,29,'smg'],[0,18,'carbine'],[-8,14,'smg'],[8,10,'shotgun'],[3,43,'carbine'],[0,8,'smg'],[-4,5,'carbine']]},
2:{event:'GENERATOR ALARM',points:[[-5,-13,'carbine'],[5,-19,'smg'],[0,-24,'carbine'],[8,-25,'shotgun'],[-8,-35,'smg'],[2,12,'carbine'],[0,-8,'carbine'],[-4,-11,'smg']],extra:[[-6,-16,'smg'],[6,-20,'carbine'],[0,-29,'carbine']]},
3:{event:'ARCHIVE BREACH',points:[[-5,-66,'carbine'],[5,-71,'smg'],[0,-77,'carbine'],[9,-72,'shotgun'],[-9,-78,'smg'],[-4,-42,'carbine'],[0,-82,'smg'],[5,-86,'carbine']],extra:[[-6,-73,'smg'],[6,-75,'carbine'],[0,-84,'shotgun']]},
4:{event:'CHECKPOINT LOCKDOWN',points:[[-3,-119,'carbine'],[4,-129,'smg'],[0,-138,'carbine'],[-8,-137,'shotgun'],[6,-135,'smg'],[-4,-111,'carbine'],[0,-105,'carbine'],[4,-115,'smg']]},
5:{event:'WEAPON RECOVERY RESPONSE',points:[[0,8,'carbine'],[-6,5,'smg'],[5,-8,'carbine']]},
6:{event:'RELAY SECURITY RESPONSE',points:[[0,-38,'carbine'],[5,-43,'smg'],[-5,-45,'carbine']]}
};
export function encounter(wave,count,extra=false){let p=ENCOUNTERS[wave];if(!p)return[];let list=extra?(p.extra||[]):p.points;return list.slice(0,extra?3:wave>=5?Math.min(3,Math.max(2,count-2)):count+1).map(([x,z,kind])=>({x,z:stretch(z),kind}))}
export function freePosition(x,z,obs,blocked){for(let dz of [0,2,-2,4,-4,6,-6])for(let dx of [0,2,-2,4,-4,6,-6,8,-8]){let a=x+dx,b=z+dz;if(Math.abs(a)<17&&b>=MIN_Z&&b<=76&&!blocked(a,b,obs,.6))return{x:a,z:b}}return null}
