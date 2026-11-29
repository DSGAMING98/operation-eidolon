// Visual optics for fictional game viewmodels; each sight has an open sight picture.
export const OPTICS={carbine:{type:'reflex',height:.205,zoom:46,radius:.061},smg:{type:'reflex',height:.187,zoom:51,radius:.049},shotgun:{type:'ring',height:.18,zoom:56,radius:.047},pistol:{type:'micro',height:.19,zoom:59,radius:.050},marksman:{type:'scope',height:.228,zoom:32,radius:.087},lmg:{type:'scope',height:.215,zoom:42,radius:.071}};
export function opticHeight(kind){return (OPTICS[kind]||OPTICS.carbine).height*(kind==='pistol'?.75:1)}
export function opticFov(kind){return (OPTICS[kind]||OPTICS.carbine).zoom}
export function addOptic(T,p,kind){let spec=OPTICS[kind],g=new T.Group();p.add(g);g.position.set(0,spec.height,-.13);let r=spec.radius,body=new T.MeshStandardMaterial({color:0x30383e,roughness:.36,metalness:.66}),rubber=new T.MeshStandardMaterial({color:0x141b21,roughness:.83}),glass=new T.MeshBasicMaterial({color:0x76c7d9,transparent:true,opacity:.075,depthWrite:false,side:T.DoubleSide}),dot=new T.MeshBasicMaterial({color:0xff6146,depthWrite:false}),darkRet=new T.MeshBasicMaterial({color:0x252e35,depthWrite:false});function add(geo,m,x,y,z){let o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
function box(x,y,z,w,h,d,m=body){return add(new T.BoxGeometry(w,h,d),m,x,y,z)}
function ring(z,rad,t,m=body){return add(new T.TorusGeometry(rad,t,8,32),m,0,0,z)}
function tube(z,length,rad,m=body){let o=add(new T.CylinderGeometry(rad,rad,length,32,1,true),m,0,0,z);o.rotation.x=Math.PI/2;o.material.side=T.DoubleSide;return o}
box(0,-r-.035,0,r*1.55,.055,.15);box(0,-r-.061,0,.09,.025,.19,rubber);
if(spec.type==='scope'){tube(-.09,.25,r+.012);ring(.042,r,.015,rubber);ring(-.22,r+.008,.012);box(0,r+.025,-.08,.063,.046,.069);box(r+.026,0,-.08,.044,.06,.063);let lens=add(new T.CircleGeometry(r-.014,32),glass,0,0,-.207);box(0,0,-.203,r*.90,.002,.002,darkRet);box(0,0,-.203,.002,r*.9,.002,darkRet);add(new T.CircleGeometry(.0025,12),dot,0,0,-.201)}
else{let length=spec.type==='ring'?.045:.085;tube(-.016,length,r+.008);ring(.032,r,.010,rubber);ring(-.060,r,.009);if(spec.type!=='ring')add(new T.CircleGeometry(r-.009,28),glass,0,0,-.05);add(new T.CircleGeometry(.0033,12),dot,0,0,-.048);box(0,-r-.013,-.025,r*1.45,.019,.10)}
return g}
