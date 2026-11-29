export const GATE_PIN='030607';
export const verifyPin=(v,hasRecords)=>hasRecords===true&&typeof v==='string'&&/^\d{6}$/.test(v)&&v===GATE_PIN;
export const hackSteps=[{prompt:'Identify the active service channel',options:['CH-19 / OFFLINE','CH-07 / ACTIVE','CH-22 / OFFLINE'],correct:1},{prompt:'Select the matching local credential',options:['A9-F2','C1-08','E7-41'],correct:2},{prompt:'Route the diagnostic session',options:['LOCAL / READ ONLY','REMOTE / OFFLINE','UNAVAILABLE'],correct:0}];
export function advanceHack(step,choice){return Number.isInteger(step)&&step>=0&&step<hackSteps.length&&choice===hackSteps[step].correct?step+1:step}
export function objectiveStatus(stage,alive,defend,stages){const s=stages[stage];if(!s)return null;return {name:s.name,number:stage+1,total:stages.length,blocked:stage===8&&alive>0,remaining:s.wave||stage===8?alive:0,seconds:s.holdout?Math.max(0,Math.ceil(s.holdout-defend)):0}}
