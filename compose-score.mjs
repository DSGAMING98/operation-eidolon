import {mkdir,writeFile} from 'node:fs/promises';
// Original 96-second loop: D-minor low strings, evolving motif, pulse, cinematic drums.
// Rendered offline at 24 kHz stereo; all sound is generated mathematically.
const SR=24000,BPM=100,beat=60/BPM,bars=40,duration=bars*4*beat,N=Math.round(SR*duration);
const L=new Float32Array(N),R=new Float32Array(N);let seed=173;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1};
const hz=m=>440*2**((m-69)/12),tau=Math.PI*2;
function add(t,dur,amp,pan,fn){let j0=Math.round(t*SR),len=Math.round(dur*SR),lg=Math.sqrt((1-pan)/2),rg=Math.sqrt((1+pan)/2);for(let j=0;j<len;j++){let v=fn(j/SR,j/len)*amp,i=(j0+j)%N;L[i]+=v*lg;R[i]+=v*rg}}
function note(t,dur,m,amp,pan,kind){let f=hz(m);add(t,dur,amp,pan,(x,p)=>{let a=Math.min(1,x/(kind==='pad'?.45:.025)),r=Math.min(1,(dur-x)/(kind==='pad'?.5:.16)),env=a*r;let phase=tau*f*x;
 if(kind==='pad')return env*(.60*Math.sin(phase+.2*Math.sin(tau*.36*x))+.25*Math.sin(phase*1.003)+.12*Math.sin(2*phase)+.07*Math.sin(3*phase));
 if(kind==='bass')return env*(.8*Math.sin(phase)+.20*Math.sin(phase*2));
 if(kind==='pluck')return env*Math.exp(-x*2.3)*(.65*Math.sin(phase)+.22*Math.sin(2*phase)+.12*Math.sin(3*phase));
 return env*(.55*Math.sin(phase)+.25*Math.sin(2*phase)+.12*Math.sin(3*phase)+.05*Math.sin(5*phase));});}
function kick(t,amp){add(t,.48,amp,0,x=>Math.sin(tau*(40*x+55*(1-Math.exp(-x*18))/18))*Math.exp(-x*9))}
function drum(t,amp,pan){let last=0;add(t,.34,amp,pan,x=>{let r=rand();last=.72*last+.28*r;return (.65*(r-last)+.35*Math.sin(tau*145*x))*Math.exp(-x*12)})}
function hat(t,amp,pan){let last=0;add(t,.09,amp,pan,x=>{let r=rand(),v=r-last;last=r;return v*.5*Math.exp(-x*48)})}
const chords=[[38,50,57,62,65],[34,46,53,58,62],[41,53,60,65,69],[36,48,55,60,64]],motif=[62,65,69,67,65,62,60,57];
for(let b=0;b<bars;b++){let t=b*4*beat,c=chords[Math.floor(b/2)%4],section=Math.floor(b/8),level=[.65,.85,1,1,.78][section];
 for(let k=1;k<c.length;k++)note(t,4*beat+.42,c[k],.037*level,(k-2.5)*.26,'pad');
 note(t,4*beat,c[0],.065*level,0,'bass');
 for(let i=0;i<8;i++){let q=t+i*beat/2;note(q,.27,c[1]+(i%4===3?12:0),.034*level,i%2?-.22:.22,'pluck');if(section>0&&i%2===0)hat(q,.032*level,i%4===0?-.42:.42)}
 if(b%2===0){note(t+.6,1.05,motif[b%8],.062*level,-.2,'lead');note(t+1.8,.49,motif[(b+2)%8],.05*level,.14,'lead')}else{note(t,1.16,motif[(b+3)%8],.051*level,.2,'lead')}
 kick(t,.16*level);kick(t+2*beat,.12*level);if(section>=1){drum(t+beat,.12*level,-.13);drum(t+3*beat,.14*level,.13)}if(section>=2){kick(t+3.5*beat,.10*level);hat(t+3.5*beat,.045,.5)}
}
// Short, low-level stereo echoes and limiter. Seamless circular buffer.
let peak=0;for(let i=0;i<N;i++){let d=(i-Math.round(.18*SR)+N)%N,e=(i-Math.round(.31*SR)+N)%N;let l=L[i]+R[d]*.09+L[e]*.05,r=R[i]+L[d]*.09+R[e]*.05;L[i]=Math.tanh(l*1.55);R[i]=Math.tanh(r*1.55);peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]))}
const buf=Buffer.alloc(44+N*4);buf.write('RIFF',0);buf.writeUInt32LE(buf.length-8,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(SR,24);buf.writeUInt32LE(SR*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(N*4,40);const norm=.82/Math.max(.01,peak);for(let i=0;i<N;i++){buf.writeInt16LE(Math.round(L[i]*norm*32767),44+i*4);buf.writeInt16LE(Math.round(R[i]*norm*32767),46+i*4)}
await mkdir('public/audio',{recursive:true});await writeFile('public/audio/mission-score.wav',buf);console.log('PASS: original mission soundtrack',duration+'s',buf.length+' bytes',SR+' Hz stereo');
