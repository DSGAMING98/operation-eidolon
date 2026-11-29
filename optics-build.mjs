import{readFile,writeFile}from'node:fs/promises';await import('./night-release.mjs');let rig=await readFile('src/shared-fps.js','utf8'),p=await readFile('src/main.js','utf8'),c=await readFile('src/chapter1.js','utf8'),a=await readFile('index.html','utf8'),b=await readFile('chapter1.html','utf8'),css=await readFile('src/style.css','utf8'),cc=await readFile('src/chapter1.css','utf8');function e(s,x,y){if(!s.includes(x))throw Error('optics anchor '+x);return s.replace(x,y)}
rig="import{addOptic,opticHeight}from './optics.js';\n"+rig;
rig=e(rig,"y:(aim?-.145:-.26)","y:(aim?-opticHeight(kind):-.26)");
rig=e(rig,"box(p,0,.118,-.11,.10,.046,.13,dark);box(p,0,.16,-.11,.073,.044,.035,metal);box(p,0,.157,-.129,.050,.024,.012,new T.MeshBasicMaterial({color:0x92b7bf}));box(p,0,.093,-len+.10,.025,.065,.04,dark);","box(p,0,.093,-len+.10,.018,.035,.035,dark);addOptic(T,p,k);");
rig=e(rig,"if(k==='marksman'){barrel(p,0,.15,-.18,.046,.29,dark);barrel(p,0,.15,-.35,.06,.13,metal)}","");
rig=e(rig,"let p=poseFor({...opts,kind:current,clock,kick,switching});","let p=poseFor({...opts,kind:current,clock,kick,switching});");
p="import{opticFov}from './optics.js';\n"+p;c="import{opticFov}from './optics.js';\n"+c;
p=e(p,"aim?49:sprint?70:66","aim?opticFov(weapon):sprint?70:66");
c=e(c,"aim?(weapon==='carbine'?45:weapon==='smg'?49:56):70","aim?opticFov(weapon):70");
css+="\nbody.ads #cross,body.ads #crosshair,body.ads #reticle{opacity:0!important}";
cc+="\nbody.ads #reticle{opacity:0!important}";
a=a.replaceAll('V0.8.1','V0.8.2');b=b.replaceAll('V0.8.1','V0.8.2');
for(let [file,s] of [['src/shared-fps.js',rig],['src/main.js',p],['src/chapter1.js',c],['index.html',a],['chapter1.html',b],['src/style.css',css],['src/chapter1.css',cc]])await writeFile(file,s);console.log('V0.8.2: physical 3D optics, aligned ADS, per-weapon FOV');
