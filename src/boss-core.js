export const HOLLOW_HP=480;
export function bossHit(hp,damage,phase){return Math.max(0,hp-damage*(phase==='exposed'?1.8:0.08))}
export function bossCycle(t){let p=t%9;return p<3?'approach':p<4.4?'warning':p<4.65?'impact':'exposed'}
export function shockHit(distance,inCover){return distance<8&&!inCover}
export const FINALE_POINTS=[[-102,-718],[-80,-704],[-62,-693],[-40,-688]];
