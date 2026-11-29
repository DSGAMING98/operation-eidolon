(()=>{
'use strict';
const el=document.getElementById('eidolon-intro');if(!el)return;
const KEY='eidolon.brand.splash.v1',menu=document.getElementById('menu');
try{if(sessionStorage.getItem(KEY)==='1'){el.remove();return}}catch{}
let running=false,ended=false,frame=0,ctx=null,started=0,timers=[];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const later=(f,t)=>{let id=setTimeout(f,t);timers.push(id);return id};
const canvas=el.querySelector('canvas'),g=canvas.getContext('2d');let particles=[];
if(menu)menu.inert=true;
const enter=el.querySelector('#eidolon-enter'),skip=el.querySelector('#eidolon-skip');
enter.focus({preventScroll:true});
function sound(){
 try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();const ac=ctx,master=ac.createGain();let vol=.72;const slider=document.getElementById('volume');if(slider)vol=Math.max(0,Math.min(1,Number(slider.value)/100));master.gain.value=vol*.48;master.connect(ac.destination);ac.resume().catch(()=>{});
 const t=ac.currentTime+.32,rate=ac.sampleRate;
 function noise(start,duration,level,from,to,Q){
  const buf=ac.createBuffer(1,Math.ceil(rate*duration),rate),d=buf.getChannelData(0);let prev=0;for(let i=0;i<d.length;i++){const x=i/d.length;prev=.55*prev+.45*(Math.random()*2-1);d[i]=(Math.random()*2-1-prev*.6)*Math.sin(Math.PI*x)**.7}
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=buf;f.type='bandpass';f.Q.value=Q;f.frequency.setValueAtTime(from,start);f.frequency.exponentialRampToValueAtTime(to,start+duration);a.gain.setValueAtTime(.001,start);a.gain.linearRampToValueAtTime(level,start+.045);a.gain.exponentialRampToValueAtTime(.001,start+duration);s.connect(f).connect(a).connect(master);s.start(start);s.stop(start+duration);
 }
 function tone(start,freq,decay,level,endFreq=freq){let o=ac.createOscillator(),a=ac.createGain();o.type='sine';o.frequency.setValueAtTime(freq,start);o.frequency.exponentialRampToValueAtTime(endFreq,start+decay);a.gain.setValueAtTime(level,start);a.gain.exponentialRampToValueAtTime(.0001,start+decay);o.connect(a).connect(master);o.start(start);o.stop(start+decay)}
 // Original sword pass, sharp steel impact and decaying inharmonic metal ring.
 noise(t,.32,.9,6200,480,1.4);noise(t+.22,.14,.78,7100,1600,2.8);
 for(const [f,d,l] of [[417,.65,.19],[1139,.7,.14],[1873,.83,.095],[3167,.47,.055],[5261,.31,.022]])tone(t+.24,f,d,l,f*.96);
 tone(t+.25,96,.65,.40,39);noise(t+.31,.7,.11,3200,220,1.2);
 tone(t+.66,48,1.6,.11,43);
 }catch{}
}
function burst(){if(reduce||!g)return;let dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);g.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:75},(_,i)=>{let x=(Math.random()-.5)*Math.min(innerWidth*.78,1000);return{x:innerWidth/2+x,y:innerHeight/2-x*.23,dx:(Math.random()-.5)*510,dy:(Math.random()-.5)*260,life:.25+Math.random()*.62,size:1+Math.random()*2.1}});let last=performance.now();const tick=now=>{let dt=Math.min(.045,(now-last)/1000);last=now;g.clearRect(0,0,innerWidth,innerHeight);for(let p of particles){p.life-=dt;if(p.life<=0)continue;p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=330*dt;g.globalAlpha=Math.min(1,p.life*2);g.strokeStyle=p.size>2?'#fce7b4':'#e54a2b';g.lineWidth=p.size;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.dx*.023,p.y-p.dy*.023);g.stroke()}g.globalAlpha=1;if(particles.some(p=>p.life>0)&&!ended)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)}
function finish(immediate=false){if(ended)return;ended=true;timers.forEach(clearTimeout);cancelAnimationFrame(frame);try{sessionStorage.setItem(KEY,'1')}catch{}const close=()=>{el.remove();if(menu)menu.inert=false;document.removeEventListener('keydown',key,true);document.removeEventListener('keyup',blockUp,true);if(ctx)ctx.close().catch(()=>{});let b=menu?.querySelector('button:not([hidden])');if(b&&b.offsetParent!==null)b.focus({preventScroll:true})};if(immediate){close();return}el.classList.add('ei-finish');setTimeout(close,reduce?0:520)}
function start(){if(running||ended)return;running=true;started=performance.now();el.classList.add('ei-run');sound();later(burst,570);later(()=>finish(),reduce?1800:3100)}
function blockUp(e){if(ended)return;e.stopImmediatePropagation()}
function key(e){if(ended)return;if(e.code==='Tab')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(e.code==='Escape')finish(true);else if(e.code==='Enter'||e.code==='Space'){if(!running)start();else finish(true)}}
enter.addEventListener('click',start);skip.addEventListener('click',()=>finish(true));document.addEventListener('keydown',key,true);document.addEventListener('keyup',blockUp,true);
window.addEventListener('pagehide',()=>{if(ctx)ctx.close().catch(()=>{})},{once:true});
})();