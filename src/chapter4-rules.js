export const STAGES=['corridor','echoes','anchors','breakdown','core','hollow','mirror','prime','reveal','reset','choice','hospital','credits'];
export const BOSS=[
 {name:'THE HOLLOW',hp:1450,windup:1.15,recovery:2.4,damage:22,attacks:['charge','ring','charge','volley']},
 {name:'THE HOLLOW / REFLECTION',hp:1750,windup:1.0,recovery:2.1,damage:25,attacks:['volley','charge','cross','ring']},
 {name:'THE HOLLOW / EIDOLON',hp:2250,windup:.9,recovery:1.85,damage:30,attacks:['cross','ring','volley','charge','ring']}
];
export const DIFFICULTY={story:{health:115,damage:.62,boss:.72},normal:{health:100,damage:1,boss:1},hard:{health:100,damage:1.25,boss:1.18}};
export const WEAPONS={carbine:{cap:30,rate:.105,damage:36,reload:1.65},smg:{cap:32,rate:.075,damage:24,reload:1.4},shotgun:{cap:8,rate:.65,damage:105,reload:2.1}};
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function bossDamage(raw,exposed,anchors=0){return anchors>0?0:Math.max(0,Math.min(120,Number.isFinite(raw)?raw:0))*(exposed?1.35:.055)}
export function attackFor(form,index){const p=BOSS[form];return p.attacks[index%p.attacks.length]}
export function inLine(px,pz,ax,az,bx,bz,width){const dx=bx-ax,dz=bz-az;const t=clamp(((px-ax)*dx+(pz-az)*dz)/Math.max(.00001,dx*dx+dz*dz),0,1);return Math.hypot(px-ax-t*dx,pz-az-t*dz)<=width}
export function ringHit(d,old,next,width=.55){return d>=old-width&&d<=next+width}
export function validCheckpoint(v){return !!v&&v.version===1&&Number.isInteger(v.stage)&&v.stage>=0&&v.stage<STAGES.length&&Object.hasOwn(DIFFICULTY,v.diff)}
export function nextStage(i){return Math.min(STAGES.length-1,i+1)}
export function canAdvance(stage,{reached=false,enemies=1,anchors=1,boss=1,cutscene=false,accepted=false}={}){switch(STAGES[stage]){case'corridor':case'core':case'reset':return reached;case'echoes':return enemies===0;case'anchors':return anchors===0;case'hollow':case'mirror':return boss<=0;case'prime':return anchors===0&&boss<=0;case'breakdown':case'reveal':case'hospital':return cutscene;case'choice':return accepted;default:return false}}
