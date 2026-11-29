export const ACTS=[
{n:'THE QUIET DISTRICT',task:'Reach the abandoned security post',kind:'reach',p:[0,0],scene:['command','raven'],hint:'Follow the last known recon signal.',minutes:2},
{n:'CONTACT',task:'Secure the evacuation street',kind:'combat',p:[-36,-42],wave:[[-24,-39],[-43,-52],[-35,-62],[-13,-52],[-48,-33],[-53,-55],[-21,-66]],hint:'Q takes cover. Aim to peek out.',minutes:3},
{n:'BORROWED TIME',task:'Board the utility truck',kind:'carEnter',p:[-36,-78],scene:['mara'],hint:'Approach the truck and press E.',minutes:1},
{n:'THE LONG WAY ROUND',task:'Drive through the evacuation route',kind:'drive',p:[-36,-78],points:[[-36,-134],[-36,-198],[32,-198],[80,-198],[80,-266],[80,-318]],hint:'W/S throttle/brake, A/D steer. Follow the checkpoints.',minutes:4},
{n:'NO SAFE DOORS',task:'Clear the hospital perimeter',kind:'combat',p:[80,-332],wave:[[57,-332],[104,-330],[67,-355],[96,-357],[83,-370],[112,-348],[47,-354],[98,-320]],hint:'Use the service courtyard and its barricades.',minutes:3},
{n:'BLACKOUT',task:'Restore the isolated emergency circuits',kind:'collect',p:[54,-354],points:[[54,-354],[105,-354],[80,-390]],hint:'Hold E at each breaker. All three are required.',minutes:3},
{n:'THE LIGHTS ARE BACK',task:'Defend the emergency generator',kind:'defend',p:[80,-368],seconds:65,wave:[[48,-340],[113,-345],[56,-388],[103,-392],[80,-320],[68,-325],[95,-325],[50,-370]],extra:[[50,-333],[110,-330],[80,-315],[48,-388]],hint:'Stay near the generator until its security cycle finishes.',minutes:3},
{n:'FIVE VOICES',task:'Find the injured recon soldier',kind:'interact',p:[80,-408],after:['medic','raven2'],hint:'Search the ward. Hold E near the survivor.',minutes:2},
{n:'THE LAST TRANSMISSION',task:'Recover the squad recorder',kind:'interact',p:[105,-405],after:['recording'],hint:'Retrieve the recorder before extraction.',minutes:1},
{n:'NOBODY LEFT BEHIND',task:'Escort the survivor to the evacuation point',kind:'escort',p:[80,-460],wave:[[56,-430],[106,-428],[54,-454],[108,-450],[80,-478],[67,-470],[97,-470]],hint:'Stay within 12 metres. Clear the route and protect him.',minutes:4},
{n:'NO PILOT',task:'Operate the rooftop emergency lift',kind:'interact',p:[80,-478],after:['command2'],hint:'Hold E to reach the aircraft.',minutes:1},
{n:'THE RIVER RUN',task:'Fly the extraction helicopter',kind:'fly',p:[80,-478],points:[[80,27,-525],[22,38,-585],[-55,32,-641],[-115,22,-700]],hint:'W/S forward/back, A/D turn, Space climb, C descend.',minutes:2},
{n:'ONE OUT',task:'Land at the river extraction pad',kind:'land',p:[-115,-725],hint:'C descends. Release throttle above the marked landing pad.',minutes:1}
];export const VOICE={
command:['COMMAND',12.32,"Raven, you're through the checkpoint. Listen carefully. Recon Seven's locator is transmitting from the municipal hospital. There are civilians in that district. Find the patrol, bring whoever you can home. No heroics."],
raven:['RAVEN-1',6.96,"You said the district was evacuated. I can see lights in those apartments. Keep the channel open. I'm going in."],
mara:['MARA / CIVILIAN RADIO',11.04,"My brother was on that patrol. He called me before the radios went quiet. He said he would be home before breakfast. Please. If you find him, tell him I'm still waiting."],
medic:['RECON SURVIVOR',15.36,"Easy, easy. Don't pull me up. My leg's gone numb. I counted six of us when we came in. I only heard five voices after the lights went out. Take the recorder. Please. Somebody needs to know what happened."],
raven2:['RAVEN-1',9.2,"I'm not leaving you here. Look at me. You're going to hear that rotor, and you're going to get on that aircraft. That's an order. Come on. Stay with me."],
command2:['COMMAND',11.84,"Raven, the extraction pilot is down. The spare aircraft is on the hospital roof. Get it airborne and follow the emergency beacons. We can take the survivor at the river landing. Do not go back into that building."],
recording:['RECON-07 / RECORDING',12.08,"Recon Seven to Command. The east wing is sealed. We can hear someone on the other side of the door. Nobody answers when we call. If anybody finds this, don't follow the signal. Please. Don't follow it."],
end:['RAVEN-1',7.28,"Command, we got one out. One. I need you to send someone back for the others. I'm not done here."]};
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const blocked=(x,z,obs,r=.45)=>x<-220+r||x>220-r||z<-765+r||z>65-r||obs.some(o=>Math.abs(x-o.x)<o.w/2+r&&Math.abs(z-o.z)<o.d/2+r);
export function sweep(x,z,dx,dz,obs,r=.45){let n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.15));for(let i=0;i<n;i++){let a=x+dx/n,b=z+dz/n;if(!blocked(a,z,obs,r))x=a;if(!blocked(x,b,obs,r))z=b}return [x,z]}
export function free(x,z,obs,r=.45){if(!blocked(x,z,obs,r))return[x,z];for(let d=1;d<25;d++)for(let i=0;i<24;i++){let a=x+Math.cos(i*Math.PI/12)*d,b=z+Math.sin(i*Math.PI/12)*d;if(!blocked(a,b,obs,r))return[a,b]}return null}
export function clear(a,b,obs,r=.45){let n=Math.max(1,Math.ceil(dist(a,b)/1.3));for(let i=0;i<=n;i++){let t=i/n;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,obs,r))return false}return true}
export function waypoint(a,b,obs){if(clear(a,b,obs))return b;let best=null,score=Infinity;for(let o of obs){if(dist(a,[o.x,o.z])>45)continue;for(let sx of [-1,1])for(let sz of [-1,1]){let p=[o.x+sx*(o.w/2+1.5),o.z+sz*(o.d/2+1.5)];if(blocked(...p,obs)||!clear(a,p,obs))continue;let s=dist(a,p)+dist(p,b);if(s<score){score=s;best=p}}}return best||b}
export function validSave(s){return !!s&&s.version===1&&Number.isInteger(s.act)&&s.act>=0&&s.act<ACTS.length&&['story','normal','hard'].includes(s.diff)&&Number.isFinite(s.time)&&s.time>=0&&s.time<100000}