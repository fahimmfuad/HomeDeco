// Builds every piece of furniture out of simple shapes. Front faces +z, origin on the floor at the centre.
const TAU=Math.PI*2, mats={}, geos={};
THREE.ColorManagement.legacyMode=false;
function mat(c,o={}){const k=c+JSON.stringify(o);return mats[k]??=new THREE.MeshStandardMaterial({color:c,roughness:.75,...o})}
const glow=c=>mat(c,{emissive:c,emissiveIntensity:.35});
function mesh(g,geo,m,x,y,z){const o=new THREE.Mesh(geo,typeof m=='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
// box: y is the bottom
function box(g,m,w,h,d,x=0,y=0,z=0){const k=[w,h,d].map(v=>v.toFixed(3)).join();return mesh(g,geos[k]??=new THREE.BoxGeometry(w,h,d),m,x,y+h/2,z)}
// soft: a cushion-like box with rounded edges
function soft(g,m,w,h,d,x=0,y=0,z=0,r=.05){
  r=Math.min(r,w/2,h/2,d/2);const k='s'+[w,h,d,r].map(v=>v.toFixed(3)).join();
  if(!geos[k]){const b=new THREE.BoxGeometry(1,1,1,7,7,7),p=b.attributes.position,n=b.attributes.normal,v=new THREE.Vector3();
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const s=[Math.sign(v.x),Math.sign(v.y),Math.sign(v.z)];v.normalize();n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,s[0]*(w/2-r)+v.x*r,s[1]*(h/2-r)+v.y*r,s[2]*(d/2-r)+v.z*r)}
    geos[k]=b}
  return mesh(g,geos[k],m,x,y+h/2,z)}
function cyl(g,m,r1,r2,h,x=0,y=0,z=0,seg=28){const k='c'+[r1,r2,h,seg].map(v=>v.toFixed(3)).join();return mesh(g,geos[k]??=new THREE.CylinderGeometry(r1,r2,h,seg),m,x,y+h/2,z)}
function ball(g,m,r,x,y,z){return mesh(g,geos['b'+r]??=new THREE.SphereGeometry(r,24,16),m,x,y,z)}
// lathe: turns a [radius, height] outline around the upright axis
function lathe(g,m,pts,x=0,y=0,z=0){const k='l'+pts.join();return mesh(g,geos[k]??=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),48),m,x,y,z)}
// bar: a square rod from point a to point b
function bar(g,m,a,b,t,t2=t){const A=new THREE.Vector3(...a),v=new THREE.Vector3(...b).sub(A),o=box(g,m,t,v.length(),t2);o.position.copy(A).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o}
// tube: a round rod or cable through a list of points
function tube(g,m,pts,t,smooth=true){const v=pts.map(p=>new THREE.Vector3(...p)),k='t'+t+smooth+pts.join();if(!geos[k]){let c;if(smooth)c=new THREE.CatmullRomCurve3(v);else{c=new THREE.CurvePath;for(let i=1;i<v.length;i++)c.add(new THREE.LineCurve3(v[i-1],v[i]))}geos[k]=new THREE.TubeGeometry(c,smooth?pts.length*8:pts.length*10,t,10)}return mesh(g,geos[k],m,0,0,0)}
// cloth: a matt fabric colour
const cloth=c=>mat(c,{roughness:.96});
// pillow: a filled cushion with pinched corners, centred on x,y,z
function pillow(g,m,w,h,t,x,y,z){const k='p'+[w,h,t];if(!geos[k]){const n=18,q=new THREE.BoxGeometry(2,2,2,n,n,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),s=Math.sign(p.getZ(i)),e=Math.pow(Math.max(0,(1-u**4)*(1-v**4)),.42);p.setXYZ(i,u*w/2*(1-.05*(1-v*v)),v*h/2*(1-.05*(1-u*u)),s*(.006+(t/2-.006)*e))}q.computeVertexNormals();geos[k]=q}return mesh(g,geos[k],m,x,y,z)}
// pad: a slab with a free outline (list of [x,z]) and rounded top and bottom edges
function pad(g,m,key,shape,h,r,y){const k='pad'+key;if(!geos[k]){const q=new THREE.ExtrudeGeometry(shape,{depth:h-2*r,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:7,curveSegments:22});q.rotateX(Math.PI/2);q.translate(0,h-r,0);geos[k]=q}return mesh(g,geos[k],m,0,y,0)}
function legs(g,m,W,D,h,t=.045,inset=.03){for(const x of[-1,1])for(const z of[-1,1])box(g,m,t,h,t,x*(W/2-t/2-inset),0,z*(D/2-t/2-inset))}
const shade=(c,f)=>{const k=new THREE.Color(c),h={};k.getHSL(h);k.setHSL(h.h,h.s,Math.max(0,Math.min(1,h.l*f)));return'#'+k.getHexString()};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

function canvasTex(n,draw){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function speckle(x,n,a,seed=7,k=2600){const r=rnd(seed);for(let i=0;i<k;i++){x.fillStyle=r()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;x.fillRect(r()*n,r()*n,2,2)}}

// laptop and cup on a desk
function kit(g,W,H){if(W<.9)return;box(g,'#2a2b2e',.36,.015,.24,-.06,H,.04);const s=box(g,'#7f9bb0',.36,.23,.01,-.06,H+.01,-.1);s.rotation.x=-.25;cyl(g,'#e6a930',.035,.035,.09,-W/2+.14,H,-.08,16)}
const M={
sofa(g,{W,D,H,c,o={}}){const[a,l=shade(c[0],.45)]=c,arm=Math.min(.2,W*.1),seat=.42,n=o.n||(W>1.75?3:2),cw=(W-arm*2)/n;
  legs(g,l,W,D,.09);soft(g,a,W,.2,D,0,.08,0,.04);
  for(const s of[-1,1])soft(g,a,arm,Math.min(.62,H*.82)-.08,D,s*(W/2-arm/2),.08,0,.06);
  soft(g,a,W,H-.1,.2,0,.08,-D/2+.1,.07);
  for(let i=0;i<n;i++){const x=-W/2+arm+cw*(i+.5);soft(g,shade(a,1.05),cw-.01,.17,D-.2,x,seat-.16,.1,.06);const b=soft(g,shade(a,1.05),cw-.03,H-seat-.0,.17,x,seat,-D/2+.27,.08);b.rotation.x=-.12}
  const p=soft(g,'#e6a930',.4,.36,.13,-W/2+arm+.22,seat+.02,-D/2+.45,.07);p.rotation.set(-.3,.25,0)},
// These three are drawn from product photos.
pebble(g,{W,D,H,c}){const m=cloth(c[0]),dark=cloth(shade(c[0],.62)),w=W/2-.035,d=D-.07,R=d*.47;
  for(const s of[-1,1]){const q=new THREE.Shape,z=d/2;q.moveTo(s*.003,-z);q.lineTo(s*(w-R),-z);q.bezierCurveTo(s*(w-R*.42),-z,s*w,-z*.55,s*w,0);q.bezierCurveTo(s*w,z*.55,s*(w-R*.42),z,s*(w-R),z);q.lineTo(s*.003,z);q.closePath();pad(g,m,'pebble'+s+W,q,.425,.075,.015)}
  const p=[[-W/2+.15,D/2-.27],[-W/2+.125,.02],[-W/2+.17,-.18],[-W/2+.32,-D/2+.16],[-.45,-D/2+.125],[0,-D/2+.12]],v=[...p,...p.slice(0,-1).reverse().map(([x,z])=>[-x,z])].map(([x,z])=>new THREE.Vector3(x,0,z)),t=.12,k='wrap'+W;
  geos[k]??=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v),110,t,22);const b=mesh(g,geos[k],m,0,H-.2,0);b.scale.y=.2/t;
  for(const s of[-1,1]){const e=mesh(g,geos.wrapend??=new THREE.SphereGeometry(t,22,18),m,s*(W/2-.15),H-.2,D/2-.27);e.scale.y=.2/t}
  geos.wrapseam??=new THREE.TorusGeometry(t+.0005,.003,6,44);const n=mesh(g,geos.wrapseam,dark,0,H-.2,-D/2+.12);n.rotation.y=Math.PI/2;n.scale.y=.2/t},
pebblechair(g,{W,D,H,c}){const m=cloth(c[0]),w=W/2-.02,z=D/2-.03,q=new THREE.Shape;cyl(g,'#2a2b2e',.24,.24,.02,0,0,0,40);
  q.moveTo(-w,0);q.bezierCurveTo(-w,-z*.75,-w*.6,-z,0,-z);q.bezierCurveTo(w*.6,-z,w,-z*.75,w,0);q.bezierCurveTo(w,z*.8,w*.65,z,0,z);q.bezierCurveTo(-w*.65,z,-w,z*.8,-w,0);pad(g,m,'pebblechair'+W,q,.4,.085,.02);
  const p=[[-W/2+.115,.1],[-W/2+.115,-.06],[-W/2+.16,-.2],[-.12,-D/2+.125]],v=[...p,[0,-D/2+.115],...p.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>new THREE.Vector3(x,0,y)),t=.11,k='chairwrap'+W;
  geos[k]??=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v),80,t,22);mesh(g,geos[k],m,0,H-.2,0).scale.y=.2/t;
  for(const s of[-1,1])mesh(g,geos.chairend??=new THREE.SphereGeometry(t,22,18),m,s*(W/2-.115),H-.2,.1).scale.y=.2/t},
chunk(g,{W,D,H,c}){const m=cloth(c[0]),a=.32,b=.35,h=W/2;box(g,shade(c[0],.45),W-.24,.03,D-.24);
  for(const s of[-1,1]){soft(g,m,h-.004,H-.015,b,s*h/2,.015,-D/2+b/2,.1);soft(g,m,a,H-.015,D,s*(h-a/2),.015,0,.1);soft(g,m,h-a+.03,.4,D-b+.1,s*(h-a+.03)/2+s*.002,.015,D/2-(D-b+.1)/2-.005,.07)}},
soder(g,{W,D,H,c,o}){const m=cloth(c[0]),l=mat('#c3c6c9',{metalness:.45,roughness:.3}),n=o.n||1,w=W/n;for(const x of[-1,1])for(const z of[-1,1])cyl(g,l,.0125,.0125,.15,x*(W/2-.07),0,z*(D/2-.07),16),cyl(g,l,.017,.017,.008,x*(W/2-.07),0,z*(D/2-.07),16);
  soft(g,m,W-.02,.17,D-.02,0,.14,0,.025);soft(g,m,W-.02,.55,.09,0,.14,-D/2+.05,.04);const s=soft(g,m,W,.115,D-.1,0,.3,.05,.055);
  for(let i=0;i<n;i++){const x=-W/2+w*(i+.5),b=pillow(g,m,w-.05,.5,.27,x,.62,-D/2+.23);b.rotation.x=-.2;const f=pillow(g,m,w*.68,.3,.17,x-w*.07,.535,-D/2+.42);f.rotation.x=-.24}},
chaise(g,{W,D,H,c}){const d=.95,cw=.95;const s=new THREE.Group;M.sofa(s,{W:W-cw+.1,D:d,H,c});s.position.set(-cw/2+.05,0,-D/2+d/2);g.add(s);c=[c[0],c[1]||shade(c[0],.45)];
  const x=W/2-cw/2;legs(g,c[1],.1,.1,.09);soft(g,c[0],cw,.22,D,x,.08,0,.05);soft(g,shade(c[0],1.05),cw-.03,.17,D-.22,x,.27,.1,.07);soft(g,c[0],cw,H-.1,.2,x,.08,-D/2+.1,.07);const b=soft(g,shade(c[0],1.05),cw-.05,H-.42,.17,x,.42,-D/2+.27,.08);b.rotation.x=-.12},
wing(g,{W,D,H,c}){const[a,l='#4a3527']=c;legs(g,l,W-.08,D-.1,.2,.04);soft(g,a,W-.06,.22,D-.1,0,.18,0,.06);soft(g,shade(a,1.06),W-.26,.14,D-.3,0,.36,.08,.06);
  const b=soft(g,a,W-.12,H-.34,.16,0,.34,-D/2+.17,.08);b.rotation.x=-.1;for(const s of[-1,1]){soft(g,a,.12,.32,D-.16,s*(W/2-.07),.3,.02,.06);const w=soft(g,a,.09,H-.62,.3,s*(W/2-.08),.58,-D/2+.27,.045);w.rotation.x=-.1}},
poang(g,{W,D,H,c}){const[a,l]=c;for(const s of[-1,1]){const x=s*(W/2-.03);box(g,l,.05,.03,D-.08,x,0,0);const f=box(g,l,.05,.56,.03,x,.02,D/2-.1);f.rotation.x=-.12;const t=box(g,l,.05,.03,D-.2,x,.55,.02);t.rotation.x=.08;const k=box(g,l,.05,H-.3,.03,x,.25,-D/2+.17);k.rotation.x=-.25}
  const s=soft(g,a,W-.14,.1,D*.62,0,.33,.06,.05);s.rotation.x=-.14;const b=soft(g,a,W-.14,H-.4,.1,0,.37,-D/2+.2,.05);b.rotation.x=-.27;const h=soft(g,a,W-.2,.2,.1,0,H-.27,-D/2+.16,.05);h.rotation.x=-.27},
tub(g,{W,D,H,c}){const[a,l='#c8c8c8']=c;cyl(g,mat(l,{metalness:.7,roughness:.3}),W*.34,W*.36,.03);cyl(g,l,.035,.035,.2);soft(g,a,W,.24,D,0,.18,0,.1);const b=soft(g,a,W,H-.24,.2,0,.24,-D/2+.12,.1);b.rotation.x=-.12;for(const s of[-1,1])soft(g,a,.13,.27,D*.6,s*(W/2-.065),.28,-D*.14,.06)},
chair(g,{W,D,H,c}){const a=c[0];legs(g,a,W,D,.45,.035,.005);box(g,a,W,.03,D-.03,0,.43,.015);for(const s of[-1,1])box(g,a,.035,H-.44,.03,s*(W/2-.022),.44,-D/2+.02);for(let i=0;i<3;i++)box(g,a,W-.04,.055,.02,0,H-.07-i*.13,-D/2+.02)},
bed(g,{W,D,H,c,o={}}){const[f,s,b]=c;box(g,f,W,H,.07,0,0,-D/2+.035);for(const x of[-1,1])box(g,f,.05,.24,D,x*(W/2-.025),.08,0);box(g,f,W,.24,.05,0,.08,D/2-.025);legs(g,f,W,D,.1,.07,0);
  soft(g,'#fbfaf7',W-.1,.24,D-.14,0,.24,0,.07);for(const x of W>1.2?[-1,1]:[0])soft(g,s=='#fbfaf7'?'#eee':'#ffffff',Math.min(.68,W/2-.1),.15,.44,x*(W/4-.01),.45,-D/2+.36,.075).rotation.x=.16;
  soft(g,s,W-.02,.12,D*.62,0,.41,D*.15,.06);soft(g,b,W+.01,.1,D*.25,0,.44,D*.3,.05);if(o.s)for(const x of[-1,1])for(const z of[.05,.55])box(g,shade(f,.95),.02,.22,D*.42,x*(W/2+.005),.06,-D/2+D*z+D*.18)},
daybed(g,{W,D,H,c}){const[f,s,b]=c;box(g,f,W,.34,D,0,.04,0);box(g,f,W,H,.05,0,0,-D/2+.025);for(const x of[-1,1])box(g,f,.05,H,D,x*(W/2-.025),0,0);for(let i=-1;i<2;i++){box(g,shade(f,.96),W/3-.05,.24,.02,i*(W/3-.02),.08,D/2+.005);ball(g,'#8d8d8d',.016,i*(W/3-.02),.21,D/2+.03)}
  soft(g,s,W-.12,.2,D-.08,0,.36,.01,.06);for(let i=-1;i<2;i++)soft(g,i?b:'#ffffff',.5,.38,.15,i*.55,.55,-D/2+.16,.075).rotation.x=-.2},
shelf(g,{W,D,H,c,o,bare}){const a=c[0],t=.022;box(g,shade(a,.93),W,H,.01,0,0,-D/2+.005);for(let i=0;i<=o.n;i++)box(g,a,t,H,D,-W/2+t/2+i*(W-t)/o.n,0,0);for(let j=0;j<=o.r;j++)box(g,a,W,t,D,0,j*(H-t)/o.r,0);
  if(bare)return;const r=rnd(Math.round(W*1e4+H*99)),cols=['#c65a45','#2f4a6d','#e6a930','#f1ece0','#5e8466','#8c3a55','#d9b48a','#3a3a40'],cw=(W-t)/o.n,ch=(H-t)/o.r;
  for(let i=0;i<o.n;i++)for(let j=0;j<o.r;j++){const x0=-W/2+t+i*cw,y=j*ch+t,q=r();
    if(q<.18)continue;if(q<.34&&cw>.25){box(g,cols[r()*8|0],cw-.06,ch*.72,D*.85,x0+cw/2-.01,y,.01);continue}
    if(q<.45){cyl(g,cols[r()*8|0],.05,.035,.13,x0+cw/2,y,0,16);continue}
    let x=x0+.01;const end=x0+cw*(.45+r()*.45)-t;while(x<end){const w=.018+r()*.025,h=ch*(.55+r()*.28);box(g,cols[r()*8|0],w,h,D*.65,x+w/2,y,.01);x+=w+.002}}},
drawers(g,{W,D,H,c,o}){const a=c[0];box(g,a,W,H-.04,D-.02,0,.04,-.01);box(g,shade(a,.8),W-.04,.05,D-.06);const w=W/o.n,h=(H-.08)/o.r;for(let i=0;i<o.n;i++)for(let j=0;j<o.r;j++){const x=-W/2+w*(i+.5),y=.05+j*h;box(g,shade(a,.985),w-.014,h-.014,.02,x,y,D/2-.01);box(g,'#a9a9a9',.1,.012,.018,x,y+h*.72,D/2+.008)}},
night(g,{W,D,H,c}){const a=c[0];box(g,a,W,.025,D,0,H-.025);for(const s of[-1,1])box(g,a,.025,H,D,s*(W/2-.012));box(g,a,W,H,.01,0,0,-D/2+.005);box(g,a,W-.04,.02,D-.02,0,.1);box(g,shade(a,1.08),W-.06,.15,.02,0,H-.19,D/2-.01);ball(g,'#999999',.014,0,H-.115,D/2+.008);
  box(g,'#7f9bb0',.13,.02,.18,W*.1,H,.02).rotation.y=.3},
wardrobe(g,{W,D,H,c,o}){const a=c[0];box(g,a,W,H-.03,D-.03,0,.03,-.015);box(g,shade(a,.7),W-.04,.03,D-.08);const w=W/o.n;for(let i=0;i<o.n;i++){const x=-W/2+w*(i+.5),y=o.r?.05+o.r*.2:.05;for(let j=0;j<(o.r||0);j++)box(g,shade(a,.97),w-.012,.19,.022,x,.05+j*.2,D/2-.018);box(g,shade(a,.98),w-.01,H-.03-y,.022,x,y,D/2-.018);box(g,'#8f8f8f',.014,.2,.02,x+(i%2?-1:1)*(w/2-.05),H*.45,D/2+.004)}},
bench(g,{W,D,H,c}){const[a,b=c[0]]=c;box(g,b,W,.025,D,0,H-.025);box(g,b,W,H-.12,D-.03,0,.09,-.015);legs(g,b,W,D,.1,.04);const n=Math.max(2,Math.round(W/.6)),w=W/n;for(let i=0;i<n;i++)box(g,shade(a,.98),w-.012,H-.14,.02,-W/2+w*(i+.5),.1,D/2-.012)},
table(g,{W,D,H,c,o}){const a=c[0],l=c[1]||a,t=Math.min(.07,W*.06);box(g,a,W,.04,D,0,H-.04);legs(g,l,W,D,H-.04,t,.015);if(o.s)box(g,a,W-.1,.02,D-.1,0,.12);if(o.b||W<.6)return;if(H<.62){box(g,'#c65a45',.24,.025,.17,-W*.2,H,.02).rotation.y=.2;box(g,'#f1ece0',.2,.02,.15,-W*.2,H+.025,.02).rotation.y=-.1;cyl(g,'#7f9bb0',.05,.035,.09,W*.22,H,0,18)}else{cyl(g,'#f7f7f5',.13,.07,.06,0,H,0);for(const[x,z]of[[-.03,0],[.04,.02],[0,-.05]])ball(g,'#e6a930',.035,x,H+.07,z)}},
round(g,{W,H,c}){const a=c[0],r=W/2;cyl(g,a,r,r,.03,0,H-.03,0,48);for(let i=0;i<3;i++){const t=i/3*TAU+.3;box(g,a,.035,H-.03,.035,Math.cos(t)*r*.72,0,Math.sin(t)*r*.72)}cyl(g,'#c65a45',.05,.04,.1,r*.2,H,0,18)},
tulip(g,{W,H,c}){const a=c[0],r=W/2;cyl(g,a,r,r*.97,.03,0,H-.03,0,56);cyl(g,a,.05,.07,H-.1,0,.06);cyl(g,a,.07,r*.5,.07,0,0,0,40);cyl(g,'#8fbbd6',.06,.045,.16,0,H,0,20);for(let i=0;i<5;i++)ball(g,i%2?'#cc4433':'#eab03c',.035,Math.cos(i*1.3)*.05,H+.22+i%2*.04,Math.sin(i*1.3)*.05)},
deskt(g,p){const{W,D,H,c}=p;box(g,c[0],W,.035,D,0,H-.035);legs(g,c[1]||c[0],W,D,H-.035,.04,.02);kit(g,W,H)},
ldesk(g,{W,D,H,c}){const[a,l]=c,k=.6;box(g,a,W,.035,k,0,H-.035,-D/2+k/2);box(g,a,k,.035,D-k,-W/2+k/2,H-.035,k/2);for(const[x,z]of[[-W/2+.05,-D/2+.05],[W/2-.05,-D/2+.05],[W/2-.05,-D/2+k-.05],[-W/2+.05,D/2-.05],[-W/2+k-.05,D/2-.05]])cyl(g,l,.02,.02,H-.035,x,0,z,14);const q=new THREE.Group;kit(q,W,H);q.position.z=-D/2+k/2;g.add(q)},
desk(g,{W,D,H,c,o}){const[a,b]=c;box(g,a,W,.035,D,0,H-.035);const u=(s,w)=>{box(g,b,w,H-.04,D-.04,s*(W/2-w/2),.0,-.01);for(let i=0;i<4;i++)box(g,a,w-.02,(H-.1)/4-.01,.015,s*(W/2-w/2),.03+i*(H-.1)/4,D/2-.024)};u(1,.34);o.t?u(-1,.34):box(g,b,.03,H-.03,D-.04,-W/2+.02);
  kit(g,W,H)},
column(g,{W,H,c}){cyl(g,c[1],W*.42,W*.42,.02);cyl(g,glow(c[0]),W/2,W/2,H-.03,0,.03,0,36).castShadow=false},
globe(g,{W,H,c}){const b=mat(c[1],{metalness:.6,roughness:.35});cyl(g,b,W*.42,W*.45,.025);cyl(g,b,.011,.011,Math.max(.01,H-W*.9),0,.02);ball(g,glow(c[0]),+(W/2).toFixed(3),0,H-W/2,0).castShadow=false},
lamp(g,{W,H,c}){const b=mat(c[1],{metalness:.4,roughness:.4});cyl(g,b,W*.3,W*.33,.025);cyl(g,b,.011,.011,H-W*.5,0,.02);cyl(g,glow(c[0]),W*.36,W/2,W*.6,0,H-W*.6,0,36).castShadow=false},
// These are drawn from product photos. bulb is where the evening light comes from.
hogvind(g,{W,H,c}){const r=W/2,steel=mat(c[0],{metalness:.25,roughness:.3}),b=.075,t=H-.016,n=20,out=[];
  cyl(g,steel,.053,.053,b,0,0,0,48);lathe(g,steel,[[0,t],[.064,t],[.064,H-.012],[.061,H-.005],[.052,H-.001],[0,H]]);
  for(let i=0;i<8;i++)cyl(g,'#3b3a39',.0022,.0022,.001,Math.cos(i*.785)*.022,H-.0004,Math.sin(i*.785)*.022,8);
  cyl(g,mat('#7d8a99',{emissive:'#ffdcae',emissiveIntensity:.1,roughness:.6}),.055,.055,t-b-.002,0,b+.001,0,48);
  for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI,q=Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.72);out.push([Math.max(.056,.056+(r-.056)*Math.pow(Math.max(0,Math.cos(a)),.55)),(b+t)/2+q*(t-b)/2])}
  const o=lathe(g,mat(c[1],{transparent:true,opacity:.5,roughness:.05,metalness:.15,side:THREE.DoubleSide,depthWrite:false}),out);o.castShadow=false;
  // reflections on the glass
  for(const[f,w]of[[-.75,.16],[.95,.07]]){const k='shine'+f+W;geos[k]??=new THREE.LatheGeometry(out.slice(4,-4).map(v=>new THREE.Vector2(v[0]+.0008,v[1])),6,f,w);const q=mesh(g,geos[k],mat('#ffffff',{transparent:true,opacity:.45,depthWrite:false,emissive:'#ffffff',emissiveIntensity:.3}),0,0,0);q.castShadow=false}
  g.userData.bulb=[0,H+.08,0]},
lauters(g,{W,H,c}){const[a,w]=c,hub=.82,R=W/2-.02;for(let i=0;i<3;i++){const t=i/3*TAU+Math.PI/6,x=Math.cos(t),z=Math.sin(t);bar(g,w,[x*R,.004,z*R],[x*.045,hub,z*.045],.026,.034);cyl(g,shade(w,.9),.017,.017,.004,x*R,0,z*R,12)}
  cyl(g,w,.07,.07,.028,0,hub-.01,0,40);cyl(g,shade(w,.95),.03,.03,.016,0,.545,0,28);cyl(g,shade(w,.95),.03,.03,.016,0,.505,0,28);cyl(g,w,.012,.012,H-.3-.5,0,.5,0,20);
  const s=lathe(g,mat(a,{emissive:'#fff0d4',emissiveIntensity:.3,side:THREE.DoubleSide}),[[.185,H-.295],[.178,H]]);s.castShadow=false;cyl(g,glow('#f3ead8'),.177,.177,.003,0,H-.03,0,40);g.userData.bulb=[0,H-.1,0]},
kloving(g,{H,c}){const m=mat(c[0],{roughness:.45,metalness:.25});lathe(g,m,[[.14,0],[.14,.012],[.132,.019],[.05,.028],[.018,.036],[.011,.055],[0,.055]]);cyl(g,m,.0075,.0075,H-.03,0,.03,0,18);cyl(g,m,.0095,.0095,.012,0,H-.012,0,18);for(const y of[.55,1])cyl(g,m,.0088,.0088,.008,0,y,0,18);
  for(const[s,y,tilt]of[[-1,H-.065,.26],[1,H-.265,.42]]){const h=new THREE.Group;bar(g,m,[0,y,0],[s*.055,y,0],.012);h.position.set(s*.115,y-.01,0);h.rotation.z=s*tilt;g.add(h);
    lathe(h,mat(c[0],{roughness:.45,metalness:.25,side:THREE.DoubleSide}),[[.065,-.085],[.062,-.079],[.058,-.02],[.055,.03],[.047,.052],[.03,.064],[.022,.068],[.022,.084],[.012,.09],[0,.09]]);lathe(h,mat('#f4f1ea',{side:THREE.BackSide}),[[.0635,-.084],[.056,-.02],[.052,.03],[0,.05]]);ball(h,glow('#fff0d0'),.026,0,-.045,0)}
  g.userData.bulb=[0,H-.35,.1]},
pslamp(g,{W,H,c}){const m=mat(c[0],{roughness:.22,metalness:.1}),x=W/2-.14,e=-W/2+.08,t=.024;lathe(g,m,[[.14,0],[.14,.004],[.08,.05],[.035,.09],[.018,.115],[.012,.14],[0,.14]],x);cyl(g,m,t/2,t/2,H-.12,x,.12,0,24);
  bar(g,m,[x+t/2,H-t/2,0],[e-t/2,H-t/2,0],t);cyl(g,m,t/2,t/2,.075,e,H-.075,0,24);lathe(g,mat(c[0],{roughness:.22,metalness:.1,side:THREE.DoubleSide}),[[.08,H-.172],[.045,H-.115],[.02,H-.078],[.012,H-.065]],e);cyl(g,glow('#fff0d0'),.03,.03,.02,e,H-.145,0,20);g.userData.bulb=[e,H-.3,0]},
slab(g,{W,H,c}){const b=mat(c[1],{metalness:.35,roughness:.32}),R=W/2,h=.22,y=H-.135-h;box(g,mat(c[2],{roughness:.9}),.21,.055,.21);cyl(g,b,.016,.016,.006,0,.055,0,20);cyl(g,b,.0065,.0065,H-.055,0,.055,0,18);
  const s=lathe(g,mat(c[0],{emissive:'#fff0d4',emissiveIntensity:.25,side:THREE.DoubleSide}),[[R,y],[R,y+h]]);s.castShadow=false;for(const v of[y+.012,y+h-.015])cyl(g,glow('#f3ead8'),R-.004,R-.004,.003,0,v,0,48);g.userData.bulb=[0,y-.12,0]},
trio(g,{H,D,c}){const m=mat(c[1],{metalness:.45,roughness:.2}),R=.095,q=.075,t=.0065,u=.27+R,tops=[[R,H-q],[-R,H-q-.24],[0,H-q-.445]];lathe(g,m,[[0,0],[D/2,0],[D/2,.012],[D/2-.006,.016],[0,.018]]);
  const n=[];for(let i=0;i<=16;i++){const a=Math.PI+i/16*Math.PI;n.push([Math.cos(a)*R,u+Math.sin(a)*R,0])}tube(g,m,n,t);cyl(g,m,t,t,tops[0][1]-u,R,u,0,16);cyl(g,m,t,t,tops[1][1]-u,-R,u,0,16);cyl(g,m,t,t,tops[2][1],0,0,.006,16);
  for(const[x,y]of tops){cyl(g,m,.026,.02,.012,x,y-q-.006,x?0:.006,24);ball(g,glow(c[0]),q,x,y,x?0:.006).castShadow=false}g.userData.bulb=[0,H-.2,.15]},
hektar3(g,{H,c}){const o={roughness:.5,metalness:.1},m=mat(c[0],o),k=mat('#1d1d1f');lathe(g,m,[[0,0],[.15,0],[.15,.022],[.143,.036],[.125,.046],[.02,.052],[0,.052]]);cyl(g,m,.012,.012,H-.05,0,.05,0,20);
  for(const[s,y,a]of[[1,H-.14,.45],[-1,H-.505,.52],[1,H-.86,.45]]){cyl(g,m,.019,.019,.03,0,y-.015,0,20);tube(g,m,[[-s*.045,y,0],[s*.07,y,0]],.007,false);cyl(g,m,.011,.011,.022,-s*.043,y-.011,0,14);const h=new THREE.Group;h.position.set(s*.075,y,0);h.rotation.z=s*a;g.add(h);
    ball(h,m,.02,0,0,0);cyl(h,m,.024,.024,.045,0,-.045,0,24);lathe(h,mat(c[0],{...o,side:THREE.DoubleSide}),[[.082,-.178],[.081,-.17],[.073,-.145],[.07,-.105],[.067,-.08],[.059,-.06],[.044,-.047],[.024,-.042]]);lathe(h,mat('#f1ebdc',{side:THREE.BackSide}),[[.08,-.176],[.07,-.145],[.067,-.105],[.06,-.075],[0,-.055]]);ball(h,glow('#fff0d0'),.028,0,-.125,0);
    tube(g,k,[[s*.06,y+.018,.012],[s*.02,y+.012,.03],[-s*.012,y-.06,.022],[s*.004,y-.13,.02],[s*.03,y-.16,.022],[s*.022,y-.11,.02],[-s*.004,y-.09,.014]],.0032)}
  g.userData.bulb=[.1,H-.55,.15]},
arch(g,{W,H,c}){const m=mat(c[1],{roughness:.45,metalness:.2}),x0=-W/2+.26,px=x0+1.33,X=v=>px-(429-v)/318*1.33,Y=v=>(487-v)*H/439;lathe(g,m,[[0,0],[.24,0],[.24,.012],[.232,.018],[0,.022]],px-.14);cyl(g,m,.0125,.0125,Y(362)-.02,px,.02,0,20);
  tube(g,m,[[429,364],[428,300],[420,250],[405,200],[378,150],[340,110],[290,76],[235,56],[180,48.5],[140,49],[111,53]].map(([a,b])=>[X(a),Y(b),0]),.0085);const top=Y(53),cy=Y(113);cyl(g,m,.012,.012,.03,x0,top-.02,0,16);cyl(g,m,.008,.008,top-cy-.12,x0,cy+.12,0,16);
  const out=[];for(let i=0;i<=20;i++){const a=-Math.PI/2+i/20*Math.PI;out.push(new THREE.Vector2(Math.max(.03,Math.cos(a)*.26),Math.sin(a)*.132))}
  for(let i=0;i<10;i++){const k='lantern'+i;geos[k]??=new THREE.LatheGeometry(out,5,i/10*TAU,TAU/10);const col=shade(c[0],i%2?.9:1.06);mesh(g,geos[k],mat(col,{emissive:col,emissiveIntensity:.22,side:THREE.DoubleSide}),x0,cy,0).castShadow=false}
  for(let i=0;i<20;i++){const a=i/20*TAU;for(const s of[-1,1])tube(g,shade(c[0],.72),[[x0+Math.cos(a)*.035,cy+s*.1315,Math.sin(a)*.035],[x0+Math.cos(a)*.1,cy+s*.1225,Math.sin(a)*.1]],.0012,false)}
  g.userData.bulb=[x0,cy-.3,0]},
blankfyr(g,{W,H,c}){const m=mat(c[1],{metalness:.35,roughness:.3}),R=W/2-.01,y=H-.275;for(let i=0;i<3;i++){const a=Math.PI/2+.12+i/3*TAU,x=Math.cos(a),z=Math.sin(a);tube(g,m,[[x*R,.01,z*R],[x*.012,.84,z*.012],[x*.012,1.08,z*.012],[x*.1,y+.01,z*.1],[x*.12,y+.05,z*.12]],.0062,false);cyl(g,'#1d1d1f',.0085,.0085,.022,x*R,0,z*R,14)}
  lathe(g,mat(c[0],{emissive:'#fff0d4',emissiveIntensity:.25,side:THREE.DoubleSide}),[[.2,y],[.148,H]]).castShadow=false;cyl(g,glow('#f3ead8'),.15,.15,.003,0,H-.02,0,40);g.userData.bulb=[0,y-.12,0]},
uplight(g,{W,H,c}){cyl(g,c[1],W*.42,W*.46,.03);cyl(g,c[1],.014,.014,H-.12,0,.02);cyl(g,c[0],W/2,.03,.13,0,H-.13,0,32);cyl(g,glow('#fff0d0'),W*.44,W*.44,.005,0,H,0,32)},
rug(g,{W,D,c,o,id}){const n=512,k='rug'+id;const t=mats[k]??=new THREE.MeshStandardMaterial({roughness:1,map:canvasTex(n,x=>{x.fillStyle=c[0];x.fillRect(0,0,n,n);const r=rnd(5);
  if(o.p=='plain'){x.strokeStyle=c[1];x.lineWidth=9;x.strokeRect(26,34,n-52,n-68)}
  if(o.p=='weave')for(let i=0;i<n;i+=8)for(let j=0;j<n;j+=8)if((i+j)/8%2){x.fillStyle=c[1];x.fillRect(i,j,8,8)}
  if(o.p=='stripe'){x.fillStyle=c[1];for(let i=0;i<n;i+=52)x.fillRect(i,0,26,n)}
  if(o.p=='birch')for(let i=0;i<9;i++){const X=i*57+12;x.fillStyle=c[1];x.fillRect(X,0,30,n);x.fillStyle=c[2];for(let j=0;j<11;j++)x.fillRect(X+(r()>.5?0:14),r()*n,8+r()*10,5+r()*7)}
  if(o.p=='ornament'){x.strokeStyle=c[2];x.lineWidth=10;x.strokeRect(20,28,n-40,n-56);x.strokeStyle=c[1];x.lineWidth=5;x.strokeRect(38,54,n-76,n-108);for(let i=0;i<5;i++)for(let j=0;j<4;j++){const X=94+i*81,Y=112+j*96;x.fillStyle=(i+j)%2?c[1]:c[2];x.beginPath();x.moveTo(X,Y-36);x.lineTo(X+30,Y);x.lineTo(X,Y+36);x.lineTo(X-30,Y);x.fill();x.fillStyle=c[0];x.beginPath();x.arc(X,Y,9,0,TAU);x.fill()}}
  if(o.p=='check')for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle=c[1];x.fillRect(i*64,j*64,64,64)}
  if(o.p=='dots'){x.fillStyle=c[1];for(let i=0;i<6;i++)for(let j=0;j<6;j++){x.beginPath();x.arc(i*86+(j%2?70:28),j*86+40,17,0,TAU);x.fill()}}
  if(o.p=='wave'){x.strokeStyle=c[1];x.lineWidth=12;for(let j=0;j<14;j++){x.beginPath();for(let i=0;i<=n;i+=16)x.lineTo(i,j*38+20+Math.sin(i/41)*13);x.stroke()}}
  speckle(x,n,.05)})});const m=o.o?cyl(g,t,W/2,W/2,.014,0,0,0,48):box(g,t,W,.014,D);m.castShadow=false},
plant(G,{W,H,c,o}){const k=H/1.5,g=new THREE.Group;g.scale.setScalar(k);G.add(g);H=1.5;const pot=.17;cyl(g,c[1],pot,pot*.8,.28,0,0,0,32);cyl(g,'#4a3527',pot*.92,pot*.92,.01,0,.275);const r=rnd(11);
  const leaf=(L,wd)=>{const k='leaf'+L.toFixed(2)+wd;if(!geos[k]){const q=new THREE.PlaneGeometry(wd,L,4,6);q.translate(0,L/2,0);const p=q.attributes.position;for(let i=0;i<p.count;i++){const u=p.getY(i)/L;p.setX(i,p.getX(i)*Math.sin(Math.PI*Math.min(1,.08+u*.9))*1.05);p.setZ(i,-u*u*L*.35+Math.abs(p.getX(i))*.3)}q.computeVertexNormals();geos[k]=q}return geos[k]};
  const L=[c[0],shade(c[0],1.25),shade(c[0],.8)].map(v=>mat(v,{side:THREE.DoubleSide}));
  if(o.k=='fig'){cyl(g,'#6b4a30',.014,.02,H*.8,0,.27,0,10);for(let i=0;i<26;i++){const y=.55+i/26*(H-.68),a=i*2.4,m=mesh(g,leaf(.27,.19),L[i%3],0,y,0);m.rotation.set(0,a,0,'YXZ');m.rotateX(.6+r()*.45)}}
  else for(let i=0;i<13;i++){const a=i*2.4,h=H*(.4+i*.038),ln=.55,st=cyl(g,L[2],.008,.013,h-.24,0,.26,0,8);const tilt=.24-i*.012;st.rotation.set(0,a,0,'YXZ');st.rotateX(tilt);st.position.set(Math.sin(a)*Math.sin(tilt)*h*.45,.26+(h-.24)/2*Math.cos(tilt),Math.cos(a)*Math.sin(tilt)*h*.45);const m=mesh(g,leaf(ln,.2),L[i%3],Math.sin(a)*Math.sin(tilt)*h*.9,.2+h*.86*Math.cos(tilt)-.08,Math.cos(a)*Math.sin(tilt)*h*.9);m.rotation.set(0,a,0,'YXZ');m.rotateX(tilt+.18)}},
corner(g,{W,D,H,c}){const a=c[0],k=.98,s=new THREE.Group;M.sofa(s,{W:W-k+.12,D:k,H,c,o:{n:3}});s.position.set(-k/2+.06,0,-D/2+k/2);g.add(s);const x=W/2-k/2,b=shade(a,1.05);
  soft(g,a,k,.2,D,x,.08,0,.05);soft(g,a,.2,H-.1,D,W/2-.1,.08,0,.07);soft(g,a,k,H-.1,.2,x,.08,-D/2+.1,.07);soft(g,a,k,.52,.2,x,.08,D/2-.1,.06);const L=(D-.42)/2;for(let i=0;i<2;i++){const z=-D/2+.21+L*(i+.5);soft(g,b,k-.22,.17,L-.01,x-.1,.26,z,.06);soft(g,b,.17,H-.42,L-.03,W/2-.27,.42,z,.08)}},
pouf(g,{W,D,H,c}){soft(g,c[0],W,H-.03,D,0,.02,0,.08);soft(g,shade(c[0],1.07),W-.02,.08,D-.02,0,H-.08,0,.04)},
agen(g,{W,D,H,c}){const a=c[0],k=shade(a,.8);legs(g,k,W-.08,D-.08,.4,.03,.02);soft(g,a,W-.06,.06,D-.06,0,.38,0,.03);for(let i=0;i<9;i++){const t=(i/8-.5)*2.6,x=Math.sin(t)*(W/2-.03),z=-Math.cos(t)*(D/2-.04);cyl(g,a,.013,.013,H-.42,x,.42,z,8);if(i<8)for(const y of[.62,H-.03]){const u=t+.1625,b=box(g,i%1?k:a,.02,.025,Math.hypot(W,D)*.17,Math.sin(u)*(W/2-.03),y,-Math.cos(u)*(D/2-.04));b.rotation.y=-u+Math.PI/2}}},
shell(g,{W,D,H,c}){const[a,l=c[0]]=c;for(const x of[-1,1])for(const z of[-1,1]){const b=cyl(g,l,.013,.011,.44,x*(W/2-.06),0,z*(D/2-.08),10);b.rotation.set(-z*.1,0,x*.1)}soft(g,a,W-.03,.05,D-.08,0,.42,.02,.025);const b=soft(g,a,W-.05,H-.47,.035,0,.47,-D/2+.05,.017);b.rotation.x=-.13},
soft(g,{W,D,H,c}){const[a,l]=c;legs(g,l,W-.05,D-.1,.4,.03,.01);soft(g,a,W-.03,.11,D-.08,0,.38,.02,.05);const b=soft(g,a,W-.05,H-.46,.08,0,.47,-D/2+.07,.04);b.rotation.x=-.1},
stool(g,{W,D,H,c}){const[a,l=c[0]]=c;cyl(g,a,W/2-.02,W/2-.02,.03,0,H-.03,0,32);for(let i=0;i<4;i++){const t=i/4*TAU+.785,b=cyl(g,l,.012,.012,H-.03,Math.cos(t)*W*.36,0,Math.sin(t)*W*.36,10);b.rotation.set(-Math.sin(t)*.08,0,Math.cos(t)*.08)}if(H>.6)mesh(g,geos.ring??=new THREE.TorusGeometry(1,.06,8,28),l,0,H*.35,0).scale.setScalar(W*.4),g.children[g.children.length-1].rotation.x=Math.PI/2},
barstool(g,{W,D,H,c}){const[a,l=c[0]]=c,s=Math.min(.65,H-.22);legs(g,l,W-.02,D-.04,s,.03,.01);for(const z of[-1,1])box(g,l,W-.06,.025,.025,0,s*.35,z*(D/2-.05));soft(g,a,W-.03,.06,D-.07,0,s-.03,.02,.03);soft(g,a,W-.05,H-s-.05,.04,0,s+.05,-D/2+.04,.02)},
office(g,{W,D,H,c,o}){const[a,l=c[0]]=c,w=Math.min(W,.62),s=H>.78?.46:.4;for(let i=0;i<5;i++){const t=i/5*TAU+.3,q=new THREE.Group;q.rotation.y=t;g.add(q);box(q,l,.045,.035,W*.45,0,.06,W*.225);ball(q,'#222222',.028,0,.03,W*.44)}cyl(g,mat('#9a9da0',{metalness:.6,roughness:.35}),.025,.03,s-.09,0,.08);soft(g,a,w*.82,.09,w*.8,0,s-.04,.02,.045);const b=soft(g,a,w*.76,H-s-.1,.08,0,s+.1,-w*.42,.04);b.rotation.x=-.12;box(g,l,.06,.2,.03,0,s,-w*.42);if(H>1.15)soft(g,shade(a,1.25),w*.42,.12,.07,0,H-.2,-w*.42,.035);if(o.arm)for(const x of[-1,1]){box(g,l,.035,.2,.04,x*w*.45,s+.02,0);soft(g,l,.07,.03,.26,x*w*.45,s+.21,.02,.015)}},
bunk(g,{W,D,H,c}){const[f,s,b]=c;for(const x of[-1,1])for(const z of[-1,1])box(g,f,.05,H,.05,x*(W/2-.025),0,z*(D/2-.025));for(const y of[.2,H*.62]){for(const x of[-1,1])box(g,f,.03,.12,D,x*(W/2-.015),y);for(const z of[-1,1])box(g,f,W,.12,.03,0,y,z*(D/2-.015));soft(g,'#fbfaf7',W-.07,.13,D-.07,0,y+.05,0,.04);soft(g,'#ffffff',.55,.1,.36,0,y+.18,-D/2+.28,.05);soft(g,s,W-.06,.06,D*.6,0,y+.15,D*.16,.03);soft(g,b,W-.05,.06,D*.22,0,y+.17,D*.33,.03)}for(const x of[-1,1])box(g,f,.025,.06,D,x*(W/2-.015),H-.08);for(let y=.3;y<H*.62;y+=.25)box(g,f,.03,.03,.36,W/2,y,D/2-.3)},
loft(g,{W,D,H,c,o}){const[f,s,b]=c,y=H-.42;for(const x of[-1,1])for(const z of[-1,1])box(g,f,.05,H,.05,x*(W/2-.025),0,z*(D/2-.025));for(const x of[-1,1]){box(g,f,.03,.14,D,x*(W/2-.015),y);box(g,f,.025,.07,D,x*(W/2-.015),H-.08)}for(const z of[-1,1])for(const h of[y,H-.08])box(g,f,W,.08,.03,0,h,z*(D/2-.015));soft(g,'#fbfaf7',W-.07,.13,D-.07,0,y+.06,0,.04);soft(g,'#ffffff',.55,.1,.36,0,y+.18,-D/2+.28,.05);soft(g,b,W-.06,.07,D*.6,0,y+.15,D*.16,.03);for(let h=.25;h<y;h+=.27)box(g,f,.03,.03,.36,W/2,h,D/2-.3);if(o.k){box(g,s,W-.1,.03,1.1,-.02,.72,-D/2+.62);const q=new THREE.Group;kit(q,1.1,.75);q.rotation.y=Math.PI/2;q.position.z=-D/2+.62;g.add(q)}},
open(g,{W,D,H,c}){const a=c[0];for(const x of[-1,1])for(const z of[-1,1])box(g,a,.035,H,.035,x*(W/2-.018),0,z*(D/2-.018));for(const y of[.15,H-.35])box(g,a,W,.02,D,0,y);cyl(g,'#8d8d8d',.012,.012,W-.05,0,0,0,10).rotation.z=Math.PI/2;g.children[g.children.length-1].position.y=H-.45;const k=['#c65a45','#f1ece0','#2f4a6d','#7fa0a5','#e6a930'];for(let i=0;i<7;i++)soft(g,k[i%5],.04,.75,D*.8,-W/2+.15+i*(W-.3)/6,H-1.24,0,.02);box(g,'#c08f55',W*.4,.2,D*.7,-W*.2,.17)},
rack(g,{W,D,H,c,o}){const a=c[0],s=c[1]||a,m=s=='#cfe3e6'?mat(s,{transparent:true,opacity:.55,roughness:.1}):s,k=Math.ceil(W/1.02);for(let i=0;i<=k;i++)for(const z of[-1,1])box(g,a,.025,H,.025,-W/2+.0125+i*(W-.025)/k,0,z*(D/2-.0125));for(let j=0;j<o.r;j++){const y=.06+j*(H-.08)/(o.r-1);box(g,m,W-.02,.018,D-.01,0,y);if(j<o.r-1){const h=(H-.08)/(o.r-1);for(let i=0;i<k;i++){const x=-W/2+(i+.5)*W/k,q=(i+j)%3;if(q==0)box(g,'#c08f55',Math.min(.3,W*.5),h*.55,D*.7,x-.05,y+.018);if(q==1)for(let e=0;e<5;e++)box(g,['#c65a45','#2f4a6d','#e6a930','#f1ece0','#5e8466'][e],.028,h*(.55+e%3*.08),D*.6,x-.08+e*.031,y+.018);if(q==2)cyl(g,'#8fbbd6',.06,.045,h*.45,x+.02,y+.018,0,18)}}}},
cubby(g,{W,D,H,c,o}){M.shelf(g,{W,D,H,c,o:{...o},bare:1});const k=['#e6a930','#8fbbd6','#cc6f7b','#8fae7a','#f4f3ef','#b9a5d3'];for(let i=0;i<o.n;i++)for(let j=0;j<o.r;j++)box(g,k[(i+j*o.n)%6],W/o.n-.05,H/o.r*.62,D-.04,-W/2+W/o.n*(i+.5),j*H/o.r+.03,.02)},
block(g,{W,D,H,c}){const a=c[0];box(g,a,W,H-.03,D,0,0);box(g,shade(a,1.1),W+.004,.03,D+.004,0,H-.03);for(const z of[-1,1])for(let i=0;i<Math.max(2,Math.round(W/.25));i++){const n=Math.max(2,Math.round(W/.25));box(g,shade(a,.88),W/n-.03,H-.12,.006,-W/2+W/n*(i+.5),.05,z*D/2)}},
cab(g,{W,D,H,c,o}){const a=c[0];box(g,a,W,H-.04,D-.02,0,.04,-.01);box(g,shade(a,.75),W-.04,.04,D-.06);const w=W/o.n;for(let i=0;i<o.n;i++){const x=-W/2+w*(i+.5);box(g,shade(a,.98),w-.01,H-.07,.02,x,.05,D/2-.01);box(g,'#8f8f8f',.012,Math.min(.16,H*.2),.018,x+(i%2||o.n==1?-1:1)*(w/2-.04),H*.52,D/2+.008)}},
glass(g,{W,D,H,c,o}){M.shelf(g,{W,D:D-.02,H,c,o,id:'g'});const w=W/o.n,gl=mat('#d9ecf0',{transparent:true,opacity:.22,roughness:.05});for(let i=0;i<o.n;i++){const x=-W/2+w*(i+.5);box(g,gl,w-.04,H-.06,.006,x,.03,D/2-.008).castShadow=false;for(const s of[-1,1])box(g,c[0],.028,H-.02,.018,x+s*(w/2-.016),.01,D/2-.008);for(const y of[.01,H-.04])box(g,c[0],w-.01,.03,.018,x,y,D/2-.008);box(g,'#8f8f8f',.01,.1,.016,x+(i%2||o.n==1?-1:1)*(w/2-.016),H*.5,D/2+.006)}},
half(g,{W,D,H,c,o}){M.shelf(g,{W,D:D-.02,H,c,o});const w=W/o.n,h=H*.42;for(let i=0;i<o.n;i++){const x=-W/2+w*(i+.5);box(g,shade(c[0],.98),w-.01,h,.018,x,.02,D/2-.008);box(g,'#8f8f8f',.012,.1,.016,x+(i%2?-1:1)*(w/2-.04),h*.75,D/2+.008);if(o.g){box(g,mat('#d9ecf0',{transparent:true,opacity:.22,roughness:.05}),w-.05,H-h-.07,.006,x,h+.04,D/2-.008).castShadow=false;for(const s of[-1,1])box(g,c[0],.028,H-h-.03,.018,x+s*(w/2-.016),h+.02,D/2-.008)}}},
playk(g,{W,D,H,c}){const a=c[0];box(g,a,W,.5,D,0,0);box(g,'#dcb27a',W,.03,D,0,.5);box(g,a,W,H-.53,.03,0,.53,-D/2+.015);box(g,'#dcb27a',W,.02,.14,0,H-.12,-D/2+.08);for(const x of[-.2,-.05])cyl(g,'#28282b',.06,.06,.008,x,.53,0,20);box(g,'#9fb0b8',.2,.006,.2,.18,.53,0);cyl(g,'#cc4433',.055,.05,.07,-.2,.538,0,18);for(const x of[-1,1])box(g,'#f4f3ef',W/2-.05,.38,.015,x*W/4,.06,D/2)},
mirror(g,{W,H,D,c}){const s=new THREE.Group;box(s,c[0],W,H,.03);const m=box(s,mat('#cfe0e8',{metalness:.35,roughness:.12}),W-.05,H-.05,.012,0,.025,.012);m.castShadow=false;const q=box(s,'#f2f8fa',.03,H*.6,.002,-W*.18,H*.25,.0195);q.rotation.z=-.25;s.rotation.x=-Math.atan((D-.04)/H);s.position.z=D/2-.03;g.add(s)},
cart(g,{W,D,H,c}){const a=c[0];for(const x of[-1,1])for(const z of[-1,1])cyl(g,a,.01,.01,H-.05,x*(W/2-.012),.05,z*(D/2-.012),10),ball(g,'#333333',.025,x*(W/2-.03),.025,z*(D/2-.03));for(const y of[.09,H*.45,H-.13]){box(g,a,W,.012,D,0,y);for(const s of[-1,1]){box(g,a,W,.08,.008,0,y,s*(D/2-.004));box(g,a,.008,.08,D,s*(W/2-.004),y)}}
  box(g,'#f1ece0',W*.4,.12,D*.6,-W*.2,H*.45+.01);cyl(g,'#e6a930',.04,.04,.14,W*.2,H-.12,0,16);cyl(g,'#8fbbd6',.045,.045,.12,-W*.1,H-.12,0,16)},
island(g,{W,D,H,c}){const[a,t]=c;box(g,t,W,.045,D,0,H-.045);legs(g,a,W,D,H-.045,.05,.03);for(const y of[.18,.5])box(g,a,W-.08,.025,D-.08,0,y);box(g,a,W-.08,.12,D-.09,0,H-.17);for(const x of[-.25,0,.25])cyl(g,['#f7f7f5','#8fbbd6','#e6a930'][(x*4+1)|0],.08,.08,.12,x*W*1.1,.525,0,20);cyl(g,'#c65a45',.11,.06,.07,W*.2,H,0,24)},
vanity(g,{W,D,H,c}){const a=c[0],h=H-.15;box(g,a,W-.03,h-.14,D-.03,0,.12,-.01);legs(g,a,W-.02,D-.02,.14,.045);for(let i=0;i<2;i++){box(g,shade(a,.97),W-.08,h/2-.11,.02,0,.16+i*(h/2-.06),D/2-.02);ball(g,'#888888',.013,0,.16+i*(h/2-.06)+(h/2-.11)/2,D/2)}box(g,'#ffffff',W,.05,D,0,h);cyl(g,'#dfe5e8',Math.min(.17,W*.36),.14,.008,0,h+.048,.02,32);const m=mat('#c5c8ca',{metalness:.8,roughness:.25});cyl(g,m,.012,.014,.14,0,h+.05,-D/2+.07,14);box(g,m,.018,.015,.13,0,h+.17,-D/2+.12)},
cabinet(g,{W,D,H,c}){box(g,c[0],W,H,D);box(g,shade(c[0],.96),W-.04,H*.3,.015,0,.06,D/2);box(g,c[0],W-.02,H*.6,.02,0,H*.37,D/2);box(g,mat('#cfe0e8',{metalness:.35,roughness:.12}),W-.1,H*.6-.09,.01,0,H*.37+.045,D/2+.01);ball(g,'#888888',.013,W/2-.06,H*.3,D/2+.02)},
tv(g,{W,H,c}){box(g,c[0],W*.35,.015,.2);box(g,c[0],.05,.08,.03);box(g,c[0],W,H-.06,.035,0,.06);box(g,mat('#27435c',{emissive:'#1c4a70',emissiveIntensity:.5,roughness:.2}),W-.02,H-.09,.005,0,.08,.018);const s=box(g,mat('#e6a930',{emissive:'#e6a930',emissiveIntensity:.3}),.16,.16,.004,W*.2,H*.5,.0195);s.rotation.z=.6},
fridge(g,{W,D,H,c}){const m=mat(c[0],{metalness:.35,roughness:.4});box(g,m,W,H,D-.04,0,0,-.02);box(g,m,W-.01,H*.62,.035,0,H*.375,D/2-.02);box(g,m,W-.01,H*.35,.035,0,.03,D/2-.02);for(const y of[H*.5,H*.24])box(g,'#8d9295',.018,.26,.025,-W/2+.06,y,D/2+.008)},
counter(g,{W,D,H,c,o}){const n=W>.8?2:1;box(g,c[0],W,H-.13,D-.05,0,.09,-.025);box(g,'#444444',W,.09,D-.12,0,0,-.05);for(let i=0;i<n;i++){const w=W/n,x=-W/2+w*(i+.5);box(g,shade(c[0],.97),w-.012,H-.16,.018,x,.1,D/2-.045);box(g,'#8d8d8d',.12,.012,.018,x,H-.14,D/2-.03)}box(g,c[1],W,.035,D,0,H-.035);
  if(o.sink){box(g,'#7e878c',.5,.004,.36,0,H,.02);box(g,'#a9b1b6',.44,.006,.3,0,H,.02);const m=mat('#c5c8ca',{metalness:.8,roughness:.25});cyl(g,m,.012,.015,.24,0,H,-D/2+.09,12);box(g,m,.02,.018,.18,0,H+.23,-D/2+.17)}},
stove(g,{W,D,H,c}){box(g,c[0],W,H-.02,D-.04,0,0,-.02);box(g,'#1f2023',W,.02,D,0,H-.02);for(const x of[-1,1])for(const z of[-1,1])cyl(g,'#4c4e52',.085,.085,.006,x*.14,H,z*.14,24);box(g,'#26282b',W-.08,.36,.02,0,.24,D/2-.045);box(g,'#9a9da0',W-.12,.018,.035,0,.64,D/2-.03);for(let i=0;i<4;i++)ball(g,'#333333',.018,-.18+i*.12,H-.1,D/2-.035);cyl(g,'#cc4433',.09,.08,.11,-.14,H+.005,-.14,24)},
toilet(g,{W,D,H,c}){const a=mat(c[0],{roughness:.3});soft(g,a,W,H-.38,.18,0,.38,-D/2+.09,.03);soft(g,a,W*.55,.36,D*.6,0,0,-.02,.07);const s=cyl(g,a,W*.5,W*.38,.12,0,.3,.08,32);s.scale.z=1.32;const l=cyl(g,'#ededed',W*.49,W*.49,.025,0,.42,.08,32);l.scale.z=1.32},
bath(g,{W,D,H,c}){const a=mat(c[0],{roughness:.3});soft(g,a,W,H-.03,D,0,0,0,.05);soft(g,'#a9d3e3',W-.16,.03,D-.16,0,H-.05,0,.015);for(const s of[-1,1]){soft(g,a,W,.05,.08,0,H-.05,s*(D/2-.04),.025);soft(g,a,.08,.05,D,s*(W/2-.04),H-.05,0,.025)}const m=mat('#c5c8ca',{metalness:.8,roughness:.25});cyl(g,m,.014,.014,.14,W/2-.05,H,0,12);box(g,m,.14,.018,.02,W/2-.11,H+.13)},
shower(g,{W,D,H}){box(g,'#f4f5f5',W,.08,D);const gl=mat('#cfe8ef',{transparent:true,opacity:.28,roughness:.1}),m=mat('#b9bdc0',{metalness:.7,roughness:.3});const a=box(g,gl,W,H-.1,.01,0,.08,D/2-.01),b=box(g,gl,.01,H-.1,D,W/2-.01,.08);a.castShadow=b.castShadow=false;box(g,m,.025,H,.025,W/2-.012,0,D/2-.012);box(g,m,W,.025,.025,0,H-.02,D/2-.012);box(g,m,.025,.025,D,W/2-.012,H-.02);cyl(g,m,.01,.01,1.1,-W/2+.08,.95,-D/2+.05,10);cyl(g,m,.09,.09,.015,-W/2+.14,H-.08,-D/2+.14,24)}
};
const protos={};
function model(id){const p=BY[id];if(!protos[id]){const g=new THREE.Group;M[p.t](g,{W:p.w,D:p.d,H:p.h,c:p.c,o:p.o,id});if(/^(table|round|tulip|night|desk|deskt|ldesk|island)$/.test(p.t)){g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&new THREE.Box3().setFromObject(o).min.y>p.h-.02&&o.position.y>p.h-.5)o.userData.deco=true})}protos[id]=g}return protos[id].clone()}

const floorTex={};
function floorMat(id){return floorTex[id]??=new THREE.MeshStandardMaterial({roughness:.8,map:canvasTex(512,(x,n)=>{const base=FLOORS.find(f=>f[0]==id)[2],r=rnd(id.length*31+3),v=k=>shade(base,1+(r()-.5)*k);
  x.fillStyle=/tile|slate|terra|checker/.test(id)?shade(base,.78):base;x.fillRect(0,0,n,n);
  if(['oak','walnut','white'].includes(id))for(let i=0;i<8;i++){let y=-r()*200;while(y<n){const h=170+r()*160;x.fillStyle=v(.16);x.fillRect(i*64,y,63,h-1.5);x.fillStyle='rgba(60,30,10,.06)';for(let k=0;k<4;k++)x.fillRect(i*64+r()*60,y,1.5,h);y+=h}}
  else if(id=='herring'){const w=32,L=128;x.save();x.fillStyle=shade(base,.75);x.fillRect(0,0,n,n);for(let a=-10;a<20;a++)for(let b=-10;b<20;b++){const X=a*L+b*w-((a*0)|0),Y=b*w-a*0;x.fillStyle=v(.18);x.fillRect(a*2*L+b*w,b*w,L-1.5,w-1.5);x.fillStyle=v(.18);x.fillRect(a*2*L+b*w+L,b*w-L+w,w-1.5,L-1.5)}x.restore()}
  else if(['tile','slate','terra','checker'].includes(id)){const s=128;for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=id=='checker'?((i+j)%2?'#3e4449':'#f1f0ec'):v(.07);x.fillRect(i*s+2,j*s+2,s-4,s-4)}speckle(x,n,.03)}
  else speckle(x,n,id=='concrete'?.035:.09,9,id=='concrete'?4000:14000)})})}
