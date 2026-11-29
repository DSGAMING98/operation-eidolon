export function route(start,goal,obs){
 const w=35,h=172,N=w*h,id=(x,z)=>(z+95)*w+x+17,point=i=>({x:i%w-17,z:Math.floor(i/w)-95});
 const solid=(x,z)=>obs.some(o=>Math.abs(x-o.x)<o.w/2+.42&&Math.abs(z-o.z)<o.d/2+.42);
 const nearest=p=>{let best=-1,d=Infinity;for(let z=Math.max(-95,Math.floor(p.z-5));z<=Math.min(76,Math.ceil(p.z+5));z++)for(let x=Math.max(-17,Math.floor(p.x-5));x<=Math.min(17,Math.ceil(p.x+5));x++){let t=(p.x-x)**2+(p.z-z)**2;if(t<d&&!solid(x,z)){best=id(x,z);d=t}}return best};
 if(![start.x,start.z,goal.x,goal.z].every(Number.isFinite))return [];
 let a=nearest(start),b=nearest(goal);if(a<0||b<0)return [];
 let prev=new Int32Array(N);prev.fill(-1);prev[a]=a;let q=new Int32Array(N),head=0,tail=1;q[0]=a;
 while(head<tail){let i=q[head++];if(i===b)break;let p=point(i);for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){let x=p.x+dx,z=p.z+dz;if(x< -17||x>17||z< -95||z>76)continue;let j=id(x,z);if(prev[j]>=0||solid(x,z))continue;prev[j]=i;q[tail++]=j}}
 if(prev[b]<0)return [];let path=[];for(let i=b;;i=prev[i]){path.push(point(i));if(i===a)break}return path.reverse();
}
export const brief=[
 ['FIELD OFFICE / WEST','Enter the west office through its side doorway. Hold E at the radio until the progress bar fills.'],
 ['SERVICE YARD','Eliminate all remaining hostiles. Use cover, right click to aim, R to reload.'],
 ['WEAPON RECOVERY','Follow the gold marker to a dropped weapon. Hold E to collect it. Switch with 1, 2 or 3.'],
 ['POWER HOUSE / EAST','Enter the east power house. Hold E at the auxiliary power console.'],
 ['POWER HOUSE','Survive the defense countdown and eliminate every hostile. Take cover near the generator.'],
 ['SIGNAL CONTROL / WEST','Enter the west control room. Hold E at the signal relay.'],
 ['RECORDS OFFICE / EAST','Enter the east office. Hold E at the terminal to start the download.'],
 ['RECORDS OFFICE','Protect the download. Clear reinforcements and wait for the countdown to finish.'],
 ['SECURITY CHECKPOINT','Approach the gate controls. Hold E until the gate opens.'],
 ['SECTOR 7','Walk through the open gate and reach the final gold marker.']
];