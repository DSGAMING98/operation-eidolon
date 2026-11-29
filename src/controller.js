export function axis(v,dead=.17){return Math.abs(v)<dead?0:Math.sign(v)*(Math.abs(v)-dead)/(1-dead)}
export function readPad(){let p=Array.from(navigator.getGamepads?.()||[]).find(p=>p&&p.connected);if(!p)return null;const b=i=>!!p.buttons[i]?.pressed;return {name:p.id,moveX:axis(p.axes[0]||0),moveZ:axis(p.axes[1]||0),lookX:axis(p.axes[2]||0),lookY:axis(p.axes[3]||0),b}}
