// Domino Protocol: post-reveal deterministic state transitions.
export function initialCascade(){return{choice:'connected',powered:false,alarm:false,dispatch:false,locked:false,wardUnlocked:false,escortThreat:0,manual:false,events:[]}}
export function selectCircuit(s,choice){if(s.powered||!['connected','isolated'].includes(choice))return s;return{...s,choice}}
export function restorePower(s){if(s.powered)return s;let a=s.choice==='connected';return{...s,powered:true,alarm:a,dispatch:a,locked:true,wardUnlocked:false,escortThreat:a?3:0,manual:!a,events:a?['POWER RESTORED','SECURITY NETWORK ONLINE','INTRUSION ALARM TRANSMITTED','REINFORCEMENTS DISPATCHED','WARD LOCKDOWN']:['POWER RESTORED','SECURITY CIRCUIT ISOLATED','ALARM TRANSMISSION BLOCKED','PATROL NOT DISPATCHED','MANUAL WARD ACCESS REQUIRED']}}
export function finishDefense(s){if(!s.powered)return s;return s.manual?{...s,events:[...s.events,'LOCAL POWER STABILIZED']}:{...s,locked:false,wardUnlocked:true,events:[...s.events,'SECURITY RESPONSE CLEARED','WARD UNLOCKED']}}
export function manualUnlock(s){return s.powered&&s.manual?{...s,locked:false,wardUnlocked:true,events:[...s.events,'MANUAL ACCESS OVERRIDE COMPLETED']}:s}
export function fromCheckpoint(s,act){if(s&&typeof s.powered==='boolean'&&Array.isArray(s.events)&&['connected','isolated'].includes(s.choice))return{...initialCascade(),...s};let q=initialCascade();if(act>=6)q=restorePower(q);if(act>=7)q=finishDefense(q);return q}
export function escortPoints(s,points){return s.dispatch?points:points.slice(0,Math.max(2,points.length-3))}
export function defenseObjective(s,base){return s.powered&&s.manual?{...base,kind:'interact',wave:undefined,extra:undefined,task:'Stabilize the isolated generator',hint:'Hold E for eight seconds at the local panel. No alarm was transmitted.'}:base}
export function wardObjective(s,base){return s.powered&&s.manual&&!s.wardUnlocked?{...base,p:[80,-395],task:'Manually override the ward lock',hint:'Security is offline. Hold E at the door for six seconds.'}:base}

export function medicalSupport(s){return s.dispatch?{hp:100,pace:3.8,reserve:210,bandages:4}:{hp:65,pace:2.65,reserve:120,bandages:2}}
