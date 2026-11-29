export function unlockedLevel(store){
  try{
    if(store.getItem('eidolon.prologue')!=='complete')return 0;
    if(store.getItem('eidolon.chapter1.complete')!=='true')return 1;
    if(store.getItem('eidolon.chapter2.complete')!=='true')return 2;
    if(store.getItem('eidolon.chapter3.complete')!=='true')return 3;
    return 4;
  }catch{return 0}
}
export function clearCampaign(store){
  try{
    const keys=[];
    for(let i=0;i<store.length;i++){const k=store.key(i);if(k&&/^eidolon\.(?:prologue(?:\.|$)|chapter[1-4]\.(?:v\d|complete$|handoff$))/.test(k))keys.push(k);}
    for(const k of keys)store.removeItem(k);
    return true;
  }catch{return false}
}
export function installCampaignFlow(level){
  let store;try{store=window.localStorage}catch{}
  const allowed=()=>unlockedLevel(store);
  if(level>allowed()){
    document.documentElement.style.visibility='hidden';
    location.replace('/');
    return;
  }
  window.eidolonCampaign={reset:()=>clearCampaign(store),allowed};
  if(level!==0){
    document.addEventListener('DOMContentLoaded',()=>{const c=document.getElementById('continue'),s=document.getElementById('start');const update=()=>{s.hidden=!c.hidden};new MutationObserver(update).observe(c,{attributes:true,attributeFilter:['hidden']});update();},{once:true});return;
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const by=id=>document.getElementById(id);
    const menu=by('menu'), resume=by('campaignResume'), next=by('campaignNext'), legacy=by('continue');
    for(const b of menu.querySelectorAll('[data-nav]'))b.hidden=true;
    by('replay').hidden=true;
    const refresh=()=>{
      const l=allowed();menu.dataset.later=l>0?'true':'false';
      resume.hidden=l===0||store?.getItem('eidolon.chapter4.complete')==='true';
      if(l>0&&!legacy.hidden)legacy.hidden=true;
      next.hidden=!(l>=1&&by('resultTag').textContent.includes('COMPLETE'));
    };
    resume.addEventListener('click',()=>{const l=allowed();if(l>0&&store?.getItem('eidolon.chapter4.complete')!=='true')location.href='/chapter'+l+'.html';});
    next.addEventListener('click',()=>{if(allowed()>=1&&by('resultTag').textContent.includes('COMPLETE'))location.href='/chapter1.html';});
    document.addEventListener('click',e=>{
      if(!e.target.closest('[data-diff],#replay'))return;
      let saved=allowed()>0||!by('continue').hidden;
      if(saved&&!window.confirm('Start a new campaign? Existing campaign progress will be reset.')){e.preventDefault();e.stopImmediatePropagation();return}
      if(!clearCampaign(store)){e.preventDefault();e.stopImmediatePropagation();alert('Enable browser storage to save campaign progress.');return}
      refresh();
    },true);
    new MutationObserver(refresh).observe(menu,{attributes:true,attributeFilter:['hidden']});
    new MutationObserver(refresh).observe(legacy,{attributes:true,attributeFilter:['hidden']});
    new MutationObserver(refresh).observe(by('resultTag'),{childList:true,subtree:true,characterData:true});
    window.addEventListener('pageshow',refresh);
    window.addEventListener('storage',refresh);
    refresh();
  },{once:true});
}
