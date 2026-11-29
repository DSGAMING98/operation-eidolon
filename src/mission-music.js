export function missionMusic(ac,out){let buffer=null,source=null,loading=false,wanted=false;const gain=ac.createGain();gain.gain.value=0;gain.connect(out);
function load(){if(loading||buffer)return;loading=true;fetch('/audio/mission-score.wav').then(r=>{if(!r.ok)throw Error('music '+r.status);return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(b=>{buffer=b;loading=false;if(wanted)start()}).catch(()=>{loading=false})}
function start(){if(!buffer||source)return;source=ac.createBufferSource();source.buffer=buffer;source.loop=true;source.connect(gain);source.start()}
function update(state,volume,voiced,terminal){wanted=state==='ground';if(wanted){if(buffer)start();else load()}const target=wanted?volume*(voiced?.22:terminal?.28:.55):0;gain.gain.setTargetAtTime(target,ac.currentTime,.45);if(!wanted&&source&&gain.gain.value<.002){try{source.stop()}catch{}source.disconnect();source=null}}
return{update};}
