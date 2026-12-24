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
function legs(g,m,W,D,h,t=.045,inset=.03){for(const x of[-1,1])for(const z of[-1,1])box(g,m,t,h,t,x*(W/2-t/2-inset),0,z*(D/2-t/2-inset))}
const shade=(c,f)=>{const k=new THREE.Color(c),h={};k.getHSL(h);k.setHSL(h.h,h.s,Math.max(0,Math.min(1,h.l*f)));return'#'+k.getHexString()};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

function canvasTex(n,draw){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function speckle(x,n,a,seed=7,k=2600){const r=rnd(seed);for(let i=0;i<k;i++){x.fillStyle=r()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;x.fillRect(r()*n,r()*n,2,2)}}

const M={
sofa(g,{W,D,H,c}){const[a,l]=c,arm=Math.min(.2,W*.1),seat=.42,n=W>2?3:2,cw=(W-arm*2)/n;
  legs(g,l,W,D,.09);soft(g,a,W,.2,D,0,.08,0,.04);
  for(const s of[-1,1])soft(g,a,arm,Math.min(.62,H*.82)-.08,D,s*(W/2-arm/2),.08,0,.06);
  soft(g,a,W,H-.1,.2,0,.08,-D/2+.1,.07);
  for(let i=0;i<n;i++){const x=-W/2+arm+cw*(i+.5);soft(g,shade(a,1.05),cw-.01,.17,D-.2,x,seat-.16,.1,.06);const b=soft(g,shade(a,1.05),cw-.03,H-seat-.0,.17,x,seat,-D/2+.27,.08);b.rotation.x=-.12}
  const p=soft(g,'#e6a930',.4,.36,.13,-W/2+arm+.22,seat+.02,-D/2+.45,.07);p.rotation.set(-.3,.25,0)},
chaise(g,{W,D,H,c}){const d=.95,cw=.95;const s=new THREE.Group;M.sofa(s,{W:W-cw+.1,D:d,H,c});s.position.set(-cw/2+.05,0,-D/2+d/2);g.add(s);
  const x=W/2-cw/2;legs(g,c[1],.1,.1,.09);soft(g,c[0],cw,.22,D,x,.08,0,.05);soft(g,shade(c[0],1.05),cw-.03,.17,D-.22,x,.27,.1,.07);soft(g,c[0],cw,H-.1,.2,x,.08,-D/2+.1,.07);const b=soft(g,shade(c[0],1.05),cw-.05,H-.42,.17,x,.42,-D/2+.27,.08);b.rotation.x=-.12},
wing(g,{W,D,H,c}){const[a,l]=c;legs(g,l,W-.08,D-.1,.2,.04);soft(g,a,W-.06,.22,D-.1,0,.18,0,.06);soft(g,shade(a,1.06),W-.26,.14,D-.3,0,.36,.08,.06);
  const b=soft(g,a,W-.12,H-.34,.16,0,.34,-D/2+.17,.08);b.rotation.x=-.1;for(const s of[-1,1]){soft(g,a,.12,.32,D-.16,s*(W/2-.07),.3,.02,.06);const w=soft(g,a,.09,H-.62,.3,s*(W/2-.08),.58,-D/2+.27,.045);w.rotation.x=-.1}},
poang(g,{W,D,H,c}){const[a,l]=c;for(const s of[-1,1]){const x=s*(W/2-.03);box(g,l,.05,.03,D-.08,x,0,0);const f=box(g,l,.05,.56,.03,x,.02,D/2-.1);f.rotation.x=-.12;const t=box(g,l,.05,.03,D-.2,x,.55,.02);t.rotation.x=.08;const k=box(g,l,.05,H-.3,.03,x,.25,-D/2+.17);k.rotation.x=-.25}
  const s=soft(g,a,W-.14,.1,D*.62,0,.33,.06,.05);s.rotation.x=-.14;const b=soft(g,a,W-.14,H-.4,.1,0,.37,-D/2+.2,.05);b.rotation.x=-.27;const h=soft(g,a,W-.2,.2,.1,0,H-.27,-D/2+.16,.05);h.rotation.x=-.27},
tub(g,{W,D,H,c}){const[a,l]=c;cyl(g,mat(l,{metalness:.7,roughness:.3}),W*.34,W*.36,.03);cyl(g,l,.035,.035,.2);soft(g,a,W,.24,D,0,.18,0,.1);const b=soft(g,a,W,H-.24,.2,0,.24,-D/2+.12,.1);b.rotation.x=-.12;for(const s of[-1,1])soft(g,a,.13,.27,D*.6,s*(W/2-.065),.28,-D*.14,.06)},
chair(g,{W,D,H,c}){const a=c[0];legs(g,a,W,D,.45,.035,.005);box(g,a,W,.03,D-.03,0,.43,.015);for(const s of[-1,1])box(g,a,.035,H-.44,.03,s*(W/2-.022),.44,-D/2+.02);for(let i=0;i<3;i++)box(g,a,W-.04,.055,.02,0,H-.07-i*.13,-D/2+.02)},
bed(g,{W,D,H,c}){const[f,s,b]=c;box(g,f,W,H,.07,0,0,-D/2+.035);for(const x of[-1,1])box(g,f,.05,.24,D,x*(W/2-.025),.08,0);box(g,f,W,.24,.05,0,.08,D/2-.025);legs(g,f,W,D,.1,.07,0);
  soft(g,'#fbfaf7',W-.1,.24,D-.14,0,.24,0,.07);for(const x of W>1.2?[-1,1]:[0])soft(g,s=='#fbfaf7'?'#eee':'#ffffff',Math.min(.68,W/2-.1),.15,.44,x*(W/4-.01),.45,-D/2+.36,.075).rotation.x=.16;
  soft(g,s,W-.02,.12,D*.62,0,.41,D*.15,.06);soft(g,b,W+.01,.1,D*.25,0,.44,D*.3,.05)},
daybed(g,{W,D,H,c}){const[f,s,b]=c;box(g,f,W,.34,D,0,.04,0);box(g,f,W,H,.05,0,0,-D/2+.025);for(const x of[-1,1])box(g,f,.05,H,D,x*(W/2-.025),0,0);for(let i=-1;i<2;i++){box(g,shade(f,.96),W/3-.05,.24,.02,i*(W/3-.02),.08,D/2+.005);ball(g,'#8d8d8d',.016,i*(W/3-.02),.21,D/2+.03)}
  soft(g,s,W-.12,.2,D-.08,0,.36,.01,.06);for(let i=-1;i<2;i++)soft(g,i?b:'#ffffff',.5,.38,.15,i*.55,.55,-D/2+.16,.075).rotation.x=-.2},
shelf(g,{W,D,H,c,o}){const a=c[0],t=.022;box(g,shade(a,.93),W,H,.01,0,0,-D/2+.005);for(let i=0;i<=o.n;i++)box(g,a,t,H,D,-W/2+t/2+i*(W-t)/o.n,0,0);for(let j=0;j<=o.r;j++)box(g,a,W,t,D,0,j*(H-t)/o.r,0);
  const r=rnd(Math.round(W*1e4+H*99)),cols=['#c65a45','#2f4a6d','#e6a930','#f1ece0','#5e8466','#8c3a55','#d9b48a','#3a3a40'],cw=(W-t)/o.n,ch=(H-t)/o.r;
  for(let i=0;i<o.n;i++)for(let j=0;j<o.r;j++){const x0=-W/2+t+i*cw,y=j*ch+t,q=r();
    if(q<.18)continue;if(q<.34&&cw>.25){box(g,cols[r()*8|0],cw-.06,ch*.72,D*.85,x0+cw/2-.01,y,.01);continue}
    if(q<.45){cyl(g,cols[r()*8|0],.05,.035,.13,x0+cw/2,y,0,16);continue}
    let x=x0+.01;const end=x0+cw*(.45+r()*.45)-t;while(x<end){const w=.018+r()*.025,h=ch*(.55+r()*.28);box(g,cols[r()*8|0],w,h,D*.65,x+w/2,y,.01);x+=w+.002}}},
drawers(g,{W,D,H,c,o}){const a=c[0];box(g,a,W,H-.04,D-.02,0,.04,-.01);box(g,shade(a,.8),W-.04,.05,D-.06);const w=W/o.n,h=(H-.08)/o.r;for(let i=0;i<o.n;i++)for(let j=0;j<o.r;j++){const x=-W/2+w*(i+.5),y=.05+j*h;box(g,shade(a,.985),w-.014,h-.014,.02,x,y,D/2-.01);box(g,'#a9a9a9',.1,.012,.018,x,y+h*.72,D/2+.008)}},
night(g,{W,D,H,c}){const a=c[0];box(g,a,W,.025,D,0,H-.025);for(const s of[-1,1])box(g,a,.025,H,D,s*(W/2-.012));box(g,a,W,H,.01,0,0,-D/2+.005);box(g,a,W-.04,.02,D-.02,0,.1);box(g,shade(a,1.08),W-.06,.15,.02,0,H-.19,D/2-.01);ball(g,'#999999',.014,0,H-.115,D/2+.008);
  cyl(g,'#d9d2c4',.05,.06,.16,.02,H,-.02,18);const l=cyl(g,glow('#fff0d0'),.075,.11,.14,.02,H+.17,-.02,24);l.castShadow=false},
wardrobe(g,{W,D,H,c,o}){const a=c[0];box(g,a,W,H-.03,D-.03,0,.03,-.015);box(g,shade(a,.7),W-.04,.03,D-.08);const w=W/o.n;for(let i=0;i<o.n;i++){const x=-W/2+w*(i+.5);box(g,shade(a,.98),w-.01,H-.08,.022,x,.05,D/2-.018);box(g,'#8f8f8f',.014,.2,.02,x+(i%2?-1:1)*(w/2-.05),H*.45,D/2+.004)}},
bench(g,{W,D,H,c}){const[a,b]=c;box(g,b,W,.025,D,0,H-.025);box(g,b,W,H-.12,D-.03,0,.09,-.015);legs(g,b,W,D,.1,.04);const n=3,w=W/n;for(let i=0;i<n;i++)box(g,a,w-.012,H-.14,.02,-W/2+w*(i+.5),.1,D/2-.012)},
table(g,{W,D,H,c,o}){const a=c[0],l=c[1]||a,t=o.leg;box(g,a,W,.04,D,0,H-.04);legs(g,l,W,D,H-.04,t,.015);if(o.shelf){box(g,a,W-.1,.02,D-.1,0,.12);box(g,'#c65a45',.24,.025,.17,-W*.2,H,.02).rotation.y=.2;box(g,'#f1ece0',.2,.02,.15,-W*.2,H+.025,.02).rotation.y=-.1;cyl(g,'#7f9bb0',.05,.035,.09,W*.22,H,0,18)}else{cyl(g,'#f7f7f5',.13,.07,.06,0,H,0);for(const[x,z]of[[-.03,0],[.04,.02],[0,-.05]])ball(g,'#e6a930',.035,x,H+.07,z)}},
round(g,{W,H,c}){const a=c[0],r=W/2;cyl(g,a,r,r,.03,0,H-.03,0,48);for(let i=0;i<3;i++){const t=i/3*TAU+.3;box(g,a,.035,H-.03,.035,Math.cos(t)*r*.72,0,Math.sin(t)*r*.72)}cyl(g,'#c65a45',.05,.04,.1,r*.2,H,0,18)},
tulip(g,{W,H,c}){const a=c[0],r=W/2;cyl(g,a,r,r*.97,.03,0,H-.03,0,56);cyl(g,a,.05,.07,H-.1,0,.06);cyl(g,a,.07,r*.5,.07,0,0,0,40);cyl(g,'#8fbbd6',.06,.045,.16,0,H,0,20);for(let i=0;i<5;i++)ball(g,i%2?'#cc4433':'#eab03c',.035,Math.cos(i*1.3)*.05,H+.22+i%2*.04,Math.sin(i*1.3)*.05)},
desk(g,{W,D,H,c,o}){const[a,b]=c;box(g,a,W,.035,D,0,H-.035);const u=(s,w)=>{box(g,b,w,H-.04,D-.04,s*(W/2-w/2),.0,-.01);for(let i=0;i<4;i++)box(g,a,w-.02,(H-.1)/4-.01,.015,s*(W/2-w/2),.03+i*(H-.1)/4,D/2-.024)};u(1,.34);o.two?u(-1,.34):box(g,b,.03,H-.03,D-.04,-W/2+.02);
  box(g,'#2a2b2e',.36,.015,.24,-.06,H,.04);const s=box(g,'#7f9bb0',.36,.23,.01,-.06,H+.01,-.1);s.rotation.x=-.25;cyl(g,'#e6a930',.035,.035,.09,-W/2+.14,H,-.08,16)},
column(g,{W,H,c}){cyl(g,c[1],W*.42,W*.42,.02);cyl(g,glow(c[0]),W/2,W/2,H-.03,0,.03,0,36).castShadow=false},
globe(g,{W,H,c}){const b=mat(c[1],{metalness:.6,roughness:.35});cyl(g,b,W*.42,W*.45,.025);cyl(g,b,.011,.011,H-W*.9,0,.02);ball(g,glow(c[0]),W/2,0,H-W/2,0).castShadow=false},
lamp(g,{W,H,c}){const b=mat(c[1],{metalness:.4,roughness:.4});cyl(g,b,W*.3,W*.33,.025);cyl(g,b,.011,.011,H-.2,0,.02);cyl(g,glow(c[0]),W*.36,W/2,W*.6,0,H-W*.6,0,36).castShadow=false},
uplight(g,{W,H,c}){cyl(g,c[1],W*.42,W*.46,.03);cyl(g,c[1],.014,.014,H-.12,0,.02);cyl(g,c[0],W/2,.03,.13,0,H-.13,0,32);cyl(g,glow('#fff0d0'),W*.44,W*.44,.005,0,H,0,32)},
rug(g,{W,D,c,o,id}){const n=512,k='rug'+id;const t=mats[k]??=new THREE.MeshStandardMaterial({roughness:1,map:canvasTex(n,x=>{x.fillStyle=c[0];x.fillRect(0,0,n,n);const r=rnd(5);
  if(o.p=='plain'){x.strokeStyle=c[1];x.lineWidth=9;x.strokeRect(26,34,n-52,n-68)}
  if(o.p=='weave')for(let i=0;i<n;i+=8)for(let j=0;j<n;j+=8)if((i+j)/8%2){x.fillStyle=c[1];x.fillRect(i,j,8,8)}
  if(o.p=='stripe'){x.fillStyle=c[1];for(let i=0;i<n;i+=52)x.fillRect(i,0,26,n)}
  if(o.p=='birch')for(let i=0;i<9;i++){const X=i*57+12;x.fillStyle=c[1];x.fillRect(X,0,30,n);x.fillStyle=c[2];for(let j=0;j<11;j++)x.fillRect(X+(r()>.5?0:14),r()*n,8+r()*10,5+r()*7)}
  if(o.p=='ornament'){x.strokeStyle=c[2];x.lineWidth=10;x.strokeRect(20,28,n-40,n-56);x.strokeStyle=c[1];x.lineWidth=5;x.strokeRect(38,54,n-76,n-108);for(let i=0;i<5;i++)for(let j=0;j<4;j++){const X=94+i*81,Y=112+j*96;x.fillStyle=(i+j)%2?c[1]:c[2];x.beginPath();x.moveTo(X,Y-36);x.lineTo(X+30,Y);x.lineTo(X,Y+36);x.lineTo(X-30,Y);x.fill();x.fillStyle=c[0];x.beginPath();x.arc(X,Y,9,0,TAU);x.fill()}}
  speckle(x,n,.05)})});const m=box(g,t,W,.014,D);m.castShadow=false},
plant(g,{W,H,c,o}){const pot=.15;cyl(g,c[1],pot,pot*.8,.28,0,0,0,32);cyl(g,'#4a3527',pot*.92,pot*.92,.01,0,.275);const r=rnd(11);
  const leaf=(L,wd)=>{const k='leaf'+L.toFixed(2)+wd;if(!geos[k]){const q=new THREE.PlaneGeometry(wd,L,4,6);q.translate(0,L/2,0);const p=q.attributes.position;for(let i=0;i<p.count;i++){const u=p.getY(i)/L;p.setX(i,p.getX(i)*Math.sin(Math.PI*Math.min(1,.08+u*.9))*1.05);p.setZ(i,-u*u*L*.35+Math.abs(p.getX(i))*.3)}q.computeVertexNormals();geos[k]=q}return geos[k]};
  const L=[c[0],shade(c[0],1.25),shade(c[0],.8)].map(v=>mat(v,{side:THREE.DoubleSide}));
  if(o.k=='fig'){cyl(g,'#6b4a30',.014,.02,H*.8,0,.27,0,10);for(let i=0;i<26;i++){const y=.55+i/26*(H-.68),a=i*2.4,m=mesh(g,leaf(.27,.19),L[i%3],0,y,0);m.rotation.set(0,a,0,'YXZ');m.rotateX(.6+r()*.45)}}
  else for(let i=0;i<13;i++){const a=i*2.4,h=H*(.4+i*.038),ln=.55,st=cyl(g,L[2],.008,.013,h-.24,0,.26,0,8);const tilt=.24-i*.012;st.rotation.set(0,a,0,'YXZ');st.rotateX(tilt);st.position.set(Math.sin(a)*Math.sin(tilt)*h*.45,.26+(h-.24)/2*Math.cos(tilt),Math.cos(a)*Math.sin(tilt)*h*.45);const m=mesh(g,leaf(ln,.2),L[i%3],Math.sin(a)*Math.sin(tilt)*h*.9,.2+h*.86*Math.cos(tilt)-.08,Math.cos(a)*Math.sin(tilt)*h*.9);m.rotation.set(0,a,0,'YXZ');m.rotateX(tilt+.18)}},
mirror(g,{W,H,D,c}){const s=new THREE.Group;box(s,c[0],W,H,.03);const m=box(s,mat('#cfe0e8',{metalness:.35,roughness:.12}),W-.05,H-.05,.012,0,.025,.012);m.castShadow=false;const q=box(s,'#f2f8fa',.03,H*.6,.002,-W*.18,H*.25,.0195);q.rotation.z=-.25;s.rotation.x=-Math.atan((D-.04)/H);s.position.z=D/2-.03;g.add(s)},
cart(g,{W,D,H,c}){const a=c[0];for(const x of[-1,1])for(const z of[-1,1])cyl(g,a,.01,.01,H-.05,x*(W/2-.012),.05,z*(D/2-.012),10),ball(g,'#333333',.025,x*(W/2-.03),.025,z*(D/2-.03));for(const y of[.09,H*.45,H-.13]){box(g,a,W,.012,D,0,y);for(const s of[-1,1]){box(g,a,W,.08,.008,0,y,s*(D/2-.004));box(g,a,.008,.08,D,s*(W/2-.004),y)}}
  box(g,'#f1ece0',W*.4,.12,D*.6,-W*.2,H*.45+.01);cyl(g,'#e6a930',.04,.04,.14,W*.2,H-.12,0,16);cyl(g,'#8fbbd6',.045,.045,.12,-W*.1,H-.12,0,16)},
island(g,{W,D,H,c}){const[a,t]=c;box(g,t,W,.045,D,0,H-.045);legs(g,a,W,D,H-.045,.05,.03);for(const y of[.18,.5])box(g,a,W-.08,.025,D-.08,0,y);box(g,a,W-.08,.12,D-.09,0,H-.17);for(const x of[-.25,0,.25])cyl(g,['#f7f7f5','#8fbbd6','#e6a930'][(x*4+1)|0],.08,.08,.12,x*W*1.1,.525,0,20);cyl(g,'#c65a45',.11,.06,.07,W*.2,H,0,24)},
vanity(g,{W,D,H,c}){const a=c[0],h=H-.15;box(g,a,W-.03,h-.14,D-.03,0,.12,-.01);legs(g,a,W-.02,D-.02,.14,.045);for(let i=0;i<2;i++){box(g,shade(a,.97),W-.08,h/2-.11,.02,0,.16+i*(h/2-.06),D/2-.02);ball(g,'#888888',.013,0,.16+i*(h/2-.06)+(h/2-.11)/2,D/2)}box(g,'#ffffff',W,.05,D,0,h);cyl(g,'#dfe5e8',.17,.14,.008,0,h+.048,.02,32);const m=mat('#c5c8ca',{metalness:.8,roughness:.25});cyl(g,m,.012,.014,.14,0,h+.05,-D/2+.07,14);box(g,m,.018,.015,.13,0,h+.17,-D/2+.12)},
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
function model(id){const p=BY[id];if(!protos[id]){const g=new THREE.Group;M[p.t](g,{W:p.w,D:p.d,H:p.h,c:p.c,o:p.o,id});protos[id]=g}return protos[id].clone()}

const floorTex={};
function floorMat(id){return floorTex[id]??=new THREE.MeshStandardMaterial({roughness:.8,map:canvasTex(512,(x,n)=>{const base=FLOORS.find(f=>f[0]==id)[2],r=rnd(id.length*31+3),v=k=>shade(base,1+(r()-.5)*k);
  x.fillStyle=/tile|slate|terra|checker/.test(id)?shade(base,.78):base;x.fillRect(0,0,n,n);
  if(['oak','walnut','white'].includes(id))for(let i=0;i<8;i++){let y=-r()*200;while(y<n){const h=170+r()*160;x.fillStyle=v(.16);x.fillRect(i*64,y,63,h-1.5);x.fillStyle='rgba(60,30,10,.06)';for(let k=0;k<4;k++)x.fillRect(i*64+r()*60,y,1.5,h);y+=h}}
  else if(id=='herring'){const w=32,L=128;x.save();x.fillStyle=shade(base,.75);x.fillRect(0,0,n,n);for(let a=-10;a<20;a++)for(let b=-10;b<20;b++){const X=a*L+b*w-((a*0)|0),Y=b*w-a*0;x.fillStyle=v(.18);x.fillRect(a*2*L+b*w,b*w,L-1.5,w-1.5);x.fillStyle=v(.18);x.fillRect(a*2*L+b*w+L,b*w-L+w,w-1.5,L-1.5)}x.restore()}
  else if(['tile','slate','terra','checker'].includes(id)){const s=128;for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=id=='checker'?((i+j)%2?'#3e4449':'#f1f0ec'):v(.07);x.fillRect(i*s+2,j*s+2,s-4,s-4)}speckle(x,n,.03)}
  else speckle(x,n,id=='concrete'?.035:.09,9,id=='concrete'?4000:14000)})})}
