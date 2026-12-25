{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rm=n=>'RM'+n.toLocaleString('en-MY');
const T=.12,WH=2.4,LOW=.14,CAP='#fffaf0',OUT='#f3dcc0';
let S=null,player='',screen='start',sel=-1,room='',wallSel='',doorSel=0,tab='shop',cat='sofa',query='',more=false,scope='room',lowWalls=false,topView=false,night=false,homes=[],hist=[],hi=-1;

/* ---------- state ---------- */
const store={get(k,d){try{return JSON.parse(localStorage.getItem('homedeco-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('homedeco-'+k,JSON.stringify(v))}catch{}}};
const newId=()=>'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function fresh(apt){const A=APTS[apt],rooms={};A.rooms.forEach(([id])=>rooms[id]={wall:/bath/.test(id)?'#cfe1ea':'#f5f2ec',floor:/bath|kitchen/.test(id)?'tile':'oak'});
  return{id:newId(),apt,title:`${player||'My'}${player?"'s":''} ${A.n.replace(/s$/,'')} home`,rooms,walls:{},doors:{},curt:'',items:A.fix.map(f=>[...f])}}
const door=i=>S.doors[i]||{s:'panel',c:i==0?'#c99a61':'#f6f4ef'};
const wallCol=(r,side)=>S.walls[r+':'+side]||S.rooms[r].wall;
const total=s=>s.items.reduce((a,i)=>a+(BY[i[0]]?.p||0),0);
const snap=()=>JSON.stringify(S);
function commit(){if(live)return shareNow();hist=hist.slice(0,hi+1);const s=snap();if(hist[hi]!==s){hist.push(s);if(hist.length>80)hist.shift();hi=hist.length-1}changed()}
function changed(){if(screen=='edit')store.set('draft',{player,state:plain(),room:live?.code});$('undo').disabled=live?!undos.length:hi<1;$('redo').disabled=live?!redos.length:hi>=hist.length-1;$('total').textContent=rm(total(S))}
function step(d){if(live)return stepShared(d);if(!hist[hi+d])return;hi+=d;S=JSON.parse(hist[hi]);sel=-1;$('title').value=S.title;build();changed();panel();tool()}

// the home without the marks that keep track of items in a shared room
const plain=()=>{const s=JSON.parse(snap());s.items=s.items.map(i=>i.slice(0,4));return s};

/* ---------- decorate together: this home is shared with other players while live is set ---------- */
let live=null,base={},dragFrom=null,undos=[],redos=[],sentAt=0,joining=false;
const shares=()=>typeof Together!='undefined'&&Together.ready;
const others=()=>live?live.people.filter(p=>!p.me):[],holder=it=>others().find(p=>p.hold&&p.sel==it[4]);
const busy=()=>drag?.moved?[S.items[drag.i],...drag.rs]:[];
// send whatever is different from what the room has
function push(){const now=Together.flat(S),d=Together.diff(base,now),was={};for(const k in d)was[k]=base[k]??null;base=now;if(Object.keys(d).length)live.send(d);return[was,d]}
function shareNow(){const[was,d]=push(),e={};for(const k of new Set([...Object.keys(was),...Object.keys(dragFrom||{})])){const a=dragFrom?.[k]??was[k],b=base[k]??null;if(a!==b)e[k]=[a,b]}
  dragFrom=null;if(Object.keys(e).length){undos.push(e);if(undos.length>80)undos.shift();redos=[]}changed()}
// while a piece is being dragged the others see it move about ten times a second
function shareDrag(){const t=performance.now();if(!live||t-sentAt<90)return;sentAt=t;const[was]=push();dragFrom??={};for(const k in was)if(!(k in dragFrom))dragFrom[k]=was[k]}
// undo only touches your own changes, and leaves anything that someone else has changed since
function stepShared(d){const e=(d<0?undos:redos).pop();if(!e)return;const f={...base},[from,to]=d<0?[1,0]:[0,1],back={};
  for(const k in e)if((base[k]??null)===e[k][from]){back[k]=e[k];if(e[k][to]===null)delete f[k];else f[k]=e[k][to]}
  if(!Object.keys(back).length){say('Someone has changed that since, so it stays');return changed()}
  (d<0?redos:undos).push(back);const c=Together.merge(S,f);push();sel=-1;refresh(c);tool()}
function refresh(c){if(c.shell)build();else if(c.items)place();$('title').value=S.title;changed();if(tab=='list'||c.shell&&tab!='shop')if(document.activeElement?.id!='own')panel()}
function arrived(f){base=f;const held=S.items[sel],d=drag&&S.items[drag.i],c=Together.merge(S,f,busy());if(!c.any)return;
  if(drag&&(drag.i=S.items.indexOf(d))<0){drag=down=dragFrom=null;ctl.enabled=true;say('Someone removed that piece')}
  if(drag)drag.rs=drag.rs.filter(o=>S.items.includes(o));
  sel=held?S.items.indexOf(held):-1;const typing=document.activeElement==$('title')&&$('title').value;refresh(c);if(typing!==false)$('title').value=typing;tool();looking()}
const looking=()=>live?.look(S.items[sel]?.[4],!!drag?.moved);
const on={home:arrived,refused(){say('That change could not be shared')},joined:n=>say(`${n} joined`),left:n=>say(`${n} left`),people(r){if(live&&r!==live)return;room2(r);tags();draw()}};
const link=()=>location.href.split('#')[0]+'#room='+live.code;
function begin(r){live=r;undos=[];redos=[];dragFrom=null;base=Together.flat(S);history.replaceState(null,'',link());try{sessionStorage.homedecoRoom=r.code}catch{}save(true);r.listen();room2(r);changed()}
async function startRoom(){joining=true;room2();try{const r=await Together.start(S,player||'Player',on);if(screen!='edit')return r.leave();begin(r)}catch(e){trouble(e)}joining=false;room2()}
async function joinRoom(code){if(joining)return;joining=true;const b=[...document.querySelectorAll('#who button,#join button,#saved button,#list button')];b.forEach(x=>x.disabled=true);$('jmsg').textContent=$('hmsg').textContent='Opening the room…';
  try{await leaveRoom();const r=await Together.join(code,player,on),s=fresh(r.info.apt);s.items=[];Together.merge(s,r.first);s.id=homes.find(h=>roomOf(h)==code)?.id||'r'+code+(+r.info.at||0).toString(36);$('dlg').close();open(s);begin(r);$('jmsg').textContent=$('hmsg').textContent='';say('You joined the room')}catch(e){trouble(e)}
  joining=false;b.forEach(x=>x.disabled=false)}
function trouble(e){const m=e.message=='missing'?'There is no room with that code. Check it with your friend.':e.message=='offline'||e.code=='auth/network-request-failed'?'Could not reach the online service. Check your internet and try again.':/operation-not-allowed|admin-restricted/.test(e.code)?'Rooms are not set up yet: Anonymous sign-in is off in Firebase.':/permission.denied/i.test(e.code+e.message)?'Rooms are not set up yet: the database rules are not published in Firebase.':'The room could not be opened. Try again in a moment.';$('jmsg').textContent=$('tgmsg').textContent=$('hmsg').textContent=m;if(screen=='edit')say(m)}
// the room stays open for the others, and in My homes. What is on screen becomes a separate copy.
function leaveRoom(){if(!live)return;keep();const r=live,gone=r.leave();live=null;S.id=newId();history.replaceState(null,'',location.href.split('#')[0]);try{delete sessionStorage.homedecoRoom}catch{}room2();tags();draw();return gone}
// the button on the picture and the window behind it
function room2(){const L=live?.people||[],b=$('together');b.hidden=!shares();
  b.innerHTML=live?`<span class="faces">${L.slice(0,4).map(p=>`<i style="background:${p.color}">${esc([...p.name][0]?.toUpperCase()||'?')}</i>`).join('')}</span>${live.online?L.length>4?L.length+' here':L.length>1?'Together':'Invite':'Reconnecting…'}`:'Play together';
  $('tgoff').hidden=!!live;$('tgon').hidden=!live;$('tgstart').disabled=joining;$('tgstart').textContent=joining?'Opening the room…':'Share this home';
  if(live){$('tgcode').textContent=live.code;$('tglink').value=link();$('tgwho').innerHTML=L.map(p=>`<li><i style="background:${p.color}"></i>${esc(p.name)}${p.me?' (you)':''}</li>`).join('')}}
// a frame and a name on the piece that another player has selected
const marks=new Map;
function tags(){const P=others().filter(p=>p.sel);for(const[id,m]of marks)if(!P.some(p=>p.id==id)){scene.remove(m.g);m.el.remove();marks.delete(id)}
  for(const p of P){let m=marks.get(p.id);if(!m){m={g:new THREE.Group,el:document.createElement('span'),b:[0,1,2,3].map(()=>new THREE.Mesh(mark.children[0].geometry,new THREE.MeshBasicMaterial({color:p.color,depthTest:false,transparent:true})))};m.b.forEach(b=>{b.renderOrder=8;m.g.add(b)});scene.add(m.g);m.el.className='tag';m.el.style.background=p.color;m.el.textContent=p.name;$('tags').append(m.el);marks.set(p.id,m)}m.key=p.sel}
  aroundThem()}
function aroundThem(){for(const m of marks.values()){const it=S.items.find(i=>i[4]==m.key);m.g.visible=!!it;m.at=null;if(it){ring(m.g,m.b,it);m.at=new THREE.Vector3(it[1],m.g.position.y+BY[it[0]].h,it[2])}}}
const spotOn=new THREE.Vector3;
function moveTags(){for(const m of marks.values()){const show=m.at&&screen=='edit';m.el.hidden=!show;if(show){spotOn.copy(m.at).project(cam);m.el.style.transform=`translate(-50%,-100%) translate(${(spotOn.x+1)/2*cv.clientWidth}px,${(1-spotOn.y)/2*cv.clientHeight-6}px)`}}}

/* ---------- 3D scene ---------- */
const cv=$('cv');let R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch{$('toast').textContent='This game needs WebGL, which this browser has turned off.';$('toast').className='on';throw Error('no webgl')}
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene,cam=new THREE.PerspectiveCamera(28,1,.5,120),ctl=new THREE.OrbitControls(cam,cv);
ctl.enableDamping=false;ctl.maxPolarAngle=1.35;ctl.minDistance=3;ctl.maxDistance=60;ctl.mouseButtons.RIGHT=THREE.MOUSE.PAN;
const hemi=new THREE.HemisphereLight('#ffffff','#e8c79a',.56),sun=new THREE.DirectionalLight('#fff3df',.72);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(hemi,sun,sun.target);
const bulbs=[...Array(8)].map(()=>{const l=new THREE.PointLight('#ffc987',0,5.5,1.6);scene.add(l);return l});
const shell=new THREE.Group,furn=new THREE.Group;scene.add(shell,furn);
const mark=new THREE.Group;mark.visible=false;scene.add(mark);const mm=new THREE.MeshBasicMaterial({color:'#c5321d',depthTest:false,transparent:true}),bars=[0,1,2,3].map(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1,.01,1),mm);m.renderOrder=9;mark.add(m);return m});
let dirty=true;const draw=()=>dirty=true;ctl.addEventListener('change',()=>{cut();draw()});
(function loop(){requestAnimationFrame(loop);if(dirty){dirty=false;R.render(scene,cam);moveTags()}})();

let segs=[],posts=[];
const roomAt=(x,z)=>APTS[S.apt].rooms.find(r=>x>r[2]&&x<r[2]+r[4]&&z>r[3]&&z<r[3]+r[5]);
const rid=(x,z)=>roomAt(x,z)?.[0]||'';
const sideMat=(r,side)=>r?mat(wallCol(r,side),{roughness:.95}):mat(OUT,{roughness:.95});
function build(){
  const A=APTS[S.apt];shell.traverse(o=>{if(o.userData.own)o.geometry.dispose()});shell.clear();segs=[];posts=[];
  box(shell,'#e9cda4',A.w+.5,.22,A.d+.5,A.w/2,-.24,A.d/2);
  for(const[id,,x,z,w,d]of A.rooms){const g=new THREE.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,(p.getX(i)+x+w/2)/1.6,(p.getZ(i)+z+d/2)/1.6);
    const m=new THREE.Mesh(g,floorMat(S.rooms[id].floor));m.position.set(x+w/2,0,z+d/2);m.receiveShadow=true;m.userData={own:1,room:id};shell.add(m)}
  const f=n=>+n.toFixed(3),pts=new Map;A.rooms.forEach(([,,x,z,w,d])=>{for(const X of[x,x+w])for(const Z of[z,z+d])pts.set(f(X)+','+f(Z),[f(X),f(Z)])});
  const P=[...pts.values()];
  for(const dir of['h','v']){const k=dir=='h'?1:0,o=1-k;for(const c of new Set(P.map(p=>p[k]))){const brk=[...new Set(P.filter(p=>p[k]==c).map(p=>p[o]))].sort((a,b)=>a-b);
    // a perpendicular wall can also meet this line without a corner on it: corners cover every case here
    for(let i=0;i+1<brk.length;i++){const a=brk[i],b=brk[i+1],m=(a+b)/2,A1=dir=='h'?rid(m,c-.05):rid(c-.05,m),B1=dir=='h'?rid(m,c+.05):rid(c+.05,m);
      if(A1==B1)continue;if(A.open.includes(A1+'|'+B1)||A.open.includes(B1+'|'+A1))continue;wall(A,dir,c,a,b,A1,B1)}}}
  for(const[x,z]of P){const at=segs.filter(s=>s.ends.some(e=>e[0]==x&&e[1]==z));if(!at.length)continue;
    const e=.09,q=(dx,dz)=>rid(x+dx,z+dz),face=(x1,z1,x2,z2,side)=>{const r=q(x1,z1)||q(x2,z2);return sideMat(q(x1,z1)==q(x2,z2)?q(x1,z1):r,side)};
    const ms=[face(e,-.01,e,.01,'w'),face(-e,-.01,-e,.01,'e'),mat(CAP),mat(CAP),face(-.01,e,.01,e,'n'),face(-.01,-e,.01,-e,'s')];
    const hiP=box(shell,ms,T,WH,T,x,0,z),lo=box(shell,ms,T,LOW,T,x,0,z);posts.push({hi:hiP,lo,at})}
  shell.traverse(o=>{if(o.isMesh)o.matrixAutoUpdate&&o.updateMatrix()});
  place();cut();draw()}
function wall(A,dir,c,a,b,rA,rB){
  const H=dir=='h',hiG=new THREE.Group,loG=new THREE.Group,sA=H?'s':'e',sB=H?'n':'w',L=a+T/2,E=b-T/2;shell.add(hiG,loG);
  const mA=sideMat(rA,sA),mB=sideMat(rB,sB),cap=mat(CAP),en=rA?mA:mB,ms=H?[en,en,cap,cap,mB,mA]:[mB,mA,cap,cap,en,en];
  const pc=(g,u,v,y,h)=>{if(v-u<.005)return;const m=H?box(g,ms,v-u,h,T,(u+v)/2,y,c):box(g,ms,T,h,v-u,c,y,(u+v)/2);m.userData.wall=[rA,sA,rB,sB]};
  const ops=[];A.doors.forEach((d,i)=>{const[at,ln]=H?[d[0],d[1]]:[d[1],d[0]];if((d[2]=='h')==H&&Math.abs(ln-c)<.02&&at>a&&at<b)ops.push({at,w:d[3],door:i})});
  A.wins.forEach(d=>{const[at,ln]=H?[d[0],d[1]]:[d[1],d[0]];if((d[2]=='h')==H&&Math.abs(ln-c)<.02&&at>a&&at<b)ops.push({at,w:d[3],small:d[4],win:1})});
  ops.sort((p,q)=>p.at-q.at);let u=L,ul=L;
  for(const o of ops){const l=Math.max(L,o.at-o.w/2),r=Math.min(E,o.at+o.w/2),w=r-l,m=(l+r)/2;pc(hiG,u,l,0,WH);u=r;
    if(o.win){const y0=o.small?1.15:.75,y1=2.1;pc(hiG,l,r,0,y0);pc(hiG,l,r,y1,WH-y1);const g=new THREE.Group;g.position.set(H?m:c,0,H?c:m);if(!H)g.rotation.y=Math.PI/2;hiG.add(g);
      const fr='#fffdf8',h=y1-y0;box(g,fr,w,.05,T+.03,0,y0);box(g,fr,w,.05,T+.03,0,y1-.05);for(const s of[-1,1])box(g,fr,.05,h,T+.03,s*(w/2-.025),y0);if(w>1)box(g,fr,.035,h,.04,0,y0);const gl=box(g,mat('#bfe3f2',{transparent:true,opacity:.35,roughness:.1}),w-.06,h-.06,.01,0,y0+.03);gl.castShadow=false;
      if(S.curt&&!o.small){const inn=(rA?-1:1)*(H?1:1),z=inn*(T/2+.05);const zz=H?z:z;box(g,'#8d7a63',w+.5,.02,.02,0,y1+.12,zz);for(const s of[-1,1])for(let i=0;i<5;i++){const q=cyl(g,mat(S.curt,{roughness:1}),.04,.048,y1+.08,s*(w/2+.17-i*.062),.05,zz,10);q.castShadow=false}}}
    else{pc(hiG,l,r,2.06,WH-2.06);pc(loG,ul,l,0,LOW);ul=r;hiG.add(leaf(o.door,w,H,m,c));const th=box(loG,mat(door(o.door).s=='none'?CAP:door(o.door).c),H?w:T*.7,.05,H?T*.7:w,H?m:c,0,H?c:m);th.userData.door=o.door}}
  pc(hiG,u,E,0,WH);pc(loG,ul,E,0,LOW);
  segs.push({hi:hiG,lo:loG,dir,c,rA,rB,ends:H?[[a,c],[b,c]]:[[c,a],[c,b]]})}
function leaf(i,w,H,m,c){const g=new THREE.Group,{s,c:col}=door(i),fr='#fffdf8';g.position.set(H?m:c,0,H?c:m);if(!H)g.rotation.y=Math.PI/2;
  for(const x of[-1,1])box(g,fr,.05,2.06,T+.05,x*(w/2-.02),0);box(g,fr,w+.04,.06,T+.05,0,2.02);
  if(s!='none'){const W=w-.1,h=2;
    if(s=='glass'){for(const x of[-1,1])box(g,col,.09,h,.045,x*(W/2-.045),.01);for(const y of[.01,.7,1.32,1.91])box(g,col,W,y<.1?.2:.08,.045,0,y);box(g,mat('#d4ecf4',{transparent:true,opacity:.45,roughness:.1}),W-.1,h-.1,.012,0,.05)}
    else{box(g,col,W,h,.045,0,.01);for(const z of[-1,1]){const Z=z*.026,dk=shade(col,.86);
      if(s=='panel')for(const x of[-1,1])for(const[y,k]of[[.16,.72],[1.05,.8]]){box(g,dk,W/2-.13,k,.012,x*W*.235,y,Z);box(g,col,W/2-.2,k-.07,.02,x*W*.235,y+.035,Z)}
      if(s=='slat')for(let y=.12;y<1.9;y+=.13)box(g,dk,W-.14,.045,.02,0,y,Z);
      if(s=='barn'){for(const y of[.06,.98,1.88])box(g,dk,W,.1,.024,0,y,Z);for(const[y,a]of[[.57,.82],[1.48,-.82]]){const b=box(g,dk,.09,1.05,.022,0,y-.525,Z);b.rotation.z=a}}}}
    for(const z of[-1,1])ball(g,mat('#c9a65a',{metalness:.6,roughness:.35}),.035,W/2-.08,1,z*.06)}
  g.traverse(o=>o.userData.door=i);return g}

// Lower the walls that stand between the camera and the rooms
function cut(){const v=cam.position.clone().sub(ctl.target),l=Math.hypot(v.x,v.z)||1,nx=v.x/l,nz=v.z/l,flat=lowWalls||topView;let ch=false;
  for(const s of segs){let low=flat;if(!low){const n=s.dir=='h'?nz:nx;if(!s.rA)low=n<-.12;else if(!s.rB)low=n>.12;else if(room){low=(s.rA==room&&n>.12)||(s.rB==room&&n<-.12)}}
    if(s.lo.visible!=low||s.hi.visible==low){s.lo.visible=low;s.hi.visible=!low;ch=true}}
  for(const p of posts){const up=p.at.some(s=>s.hi.visible);p.hi.visible=up;p.lo.visible=!up}
  if(ch)R.shadowMap.needsUpdate=true}
const eta=1e-3;
function ext(p,r){const a=r*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return[(p.w*c+p.d*s)/2,(p.w*s+p.d*c)/2]}
function place(){furn.clear();let n=0;const used=new Set;bulbs.forEach(b=>b.intensity=0);S.items.forEach((it,i)=>{const p=BY[it[0]];if(!p)return;const g=model(it[0]);g.userData.item=i;g.rotation.y=it[3]*Math.PI/180;
    let y=p.t=='rug'?.002+i*eta*.3:0;if(onTop(p)){const b=under(it);if(b){y=topOf(BY[b[0]]);used.add(b)}}
    g.position.set(it[1],y,it[2]);furn.add(g);if(night&&/^(light|tlamp)$/.test(p.cat)&&n<8){const b=bulbs[n++];const[u,h,v]=g.userData.bulb||[0,Math.min(p.h+.1,1.8-y),0],[bx,bz]=spin(u,v,it[3]);b.position.set(it[1]+bx,y+h,it[2]+bz);b.intensity=1.7}});
  // clear the laptop, fruit bowl or book off anything that holds a TV, lamp or plant
  furn.children.forEach(g=>{if(used.has(S.items[g.userData.item]))g.traverse(o=>{if(o.userData.deco)o.visible=false})});
  // lamp shades glow more in the evening
  for(const k in mats){const m=mats[k];if(m.emissive.getHex())m.emissiveIntensity=(m.userData.glow??=m.emissiveIntensity)*(night?2.2:1)}
  R.shadowMap.needsUpdate=true;outline();aroundThem();draw()}
// Lamps with a long arm only take up floor space at the base, so they can reach over a sofa. Values: base offset to the right, base width.
const FOOT={arch:[.605,.48],pslamp:[.165,.28]};
function foot(it){const p=BY[it[0]],f=FOOT[p.t];if(!f)return[it[1],it[2],ext(p,it[3])];const[x,z]=spin(f[0],0,it[3]);return[it[1]+x,it[2]+z,ext({w:f[1],d:f[1]},it[3])]}
function hit(a,b,m=.02){const[x,z,A]=foot(a),[u,v,B]=foot(b);return Math.abs(x-u)<A[0]+B[0]-m&&Math.abs(z-v)<A[1]+B[1]-m}
// TVs, table lamps and small plants stand on any of these, as long as it is not too tall
const onTop=p=>p.t=='tv'||!!p.o.q,flatT=p=>p.t=='rug'||onTop(p),TOP=/^(bench|drawers|table|round|tulip|night|desk|deskt|ldesk|cab|block|island|counter|vanity|shelf|cubby|glass|half|rack)$/;
const holds=q=>TOP.test(q.t)&&q.h<1.5,topOf=q=>q.t=='vanity'?q.h-.1:q.h;
const spin=(x,z,deg)=>{const a=deg*Math.PI/180;return[x*Math.cos(a)+z*Math.sin(a),-x*Math.sin(a)+z*Math.cos(a)]};
const inside=(b,x,z,m=.02)=>{const q=BY[b[0]],[u,v]=spin(x-b[1],z-b[2],-b[3]);return Math.abs(u)<q.w/2+m&&Math.abs(v)<q.d/2+m};
const under=it=>S.items.filter(o=>o!==it&&BY[o[0]]&&holds(BY[o[0]])&&inside(o,it[1],it[2])).sort((a,b)=>topOf(BY[b[0]])-topOf(BY[a[0]]))[0];
// keep an item within the edges of what it stands on
function settle(it,b){const q=BY[b[0]],e=ext(BY[it[0]],it[3]-b[3]),[u,v]=spin(it[1]-b[1],it[2]-b[2],-b[3]),k=(n,h)=>Math.max(-Math.max(0,h),Math.min(Math.max(0,h),n)),[x,z]=spin(k(u,q.w/2-e[0]),k(v,q.d/2-e[1]),b[3]);it[1]=b[1]+x;it[2]=b[2]+z;return it}
// things standing on a piece of furniture move and turn with it
const riders=b=>holds(BY[b[0]])?S.items.filter(o=>o!==b&&BY[o[0]]&&onTop(BY[o[0]])&&under(o)===b):[];
function carry(b,fn,rs=riders(b)){const f=rs.map(o=>[o,o[1]-b[1],o[2]-b[2],o[3]-b[3]]),r=b[3];fn();for(const[o,x,z,t]of f){const[u,v]=spin(x,z,b[3]-r);o[1]=b[1]+u;o[2]=b[2]+v;o[3]=(t+b[3]+360)%360;it3(o)}}
function clash(it,skip){const p=BY[it[0]];if(p.t=='rug')return null;
  if(onTop(p)){const b=under(it);return S.items.find((o,i)=>{const q=BY[o[0]];return i!=skip&&o!==it&&q&&(b?onTop(q)&&under(o)===b:!flatT(q))&&hit(it,o,.03)})}
  return S.items.find((o,i)=>i!=skip&&BY[o[0]]&&!flatT(BY[o[0]])&&hit(it,o,tuck(p,BY[o[0]])?.45:.03))}
const SEAT=/^(chair|shell|soft|office|stool|barstool)$/,TAB=/^(table|tulip|round|desk|deskt|ldesk|island)$/,tuck=(a,b)=>(SEAT.test(a.t)&&TAB.test(b.t))||(SEAT.test(b.t)&&TAB.test(a.t));
function keepIn(it){const r=roomAt(it[1],it[2])||S&&nearest(it[1],it[2]),e=ext(BY[it[0]],it[3]),g=T/2+.005,k=(v,a,b,h)=>b-a<2*h?(a+b)/2:Math.max(a+h,Math.min(b-h,v));
  it[1]=k(it[1],r[2]+g,r[2]+r[4]-g,e[0]);it[2]=k(it[2],r[3]+g,r[3]+r[5]-g,e[1]);return it}
const nearest=(x,z)=>APTS[S.apt].rooms.map(r=>[r,Math.hypot(Math.max(r[2]-x,0,x-r[2]-r[4]),Math.max(r[3]-z,0,z-r[3]-r[5]))]).sort((a,b)=>a[1]-b[1])[0][0];
function outline(){const it=S&&S.items[sel];mark.visible=!!it;if(!it)return;mm.color.set(clash(it,sel)?'#c5321d':'#33122f');ring(mark,bars,it)}
function ring(g,bars,it){const p=BY[it[0]],w=p.w+.08,d=p.d+.08,t=.035,on=onTop(p)&&under(it);g.position.set(it[1],(on?topOf(BY[on[0]]):0)+.03,it[2]);g.rotation.y=it[3]*Math.PI/180;
  [[w,t,0,d/2],[w,t,0,-d/2],[t,d,w/2,0],[t,d,-w/2,0]].forEach(([a,b,x,z],i)=>{bars[i].scale.set(a,1,b);bars[i].position.set(x,0,z)})}

/* ---------- camera ---------- */
function frame(keep){if(!S)return;const A=APTS[S.apt],r=room&&A.rooms.find(q=>q[0]==room),bx=r?[r[2],r[3],r[2]+r[4],r[3]+r[5]]:[-.25,-.25,A.w+.25,A.d+.25],c=new THREE.Vector3((bx[0]+bx[2])/2,r?.6:.3,(bx[1]+bx[3])/2);
  const dir=topView?new THREE.Vector3(0,1,.001):keep?cam.position.clone().sub(ctl.target).normalize():new THREE.Vector3(.42,1.02,.92).normalize();
  const cs=[];for(const x of[bx[0],bx[2]])for(const z of[bx[1],bx[3]])for(const y of[0,topView?0:WH*.9])cs.push(new THREE.Vector3(x,y,z));
  ctl.target.copy(c);let lo=2,hi=70;const edit=screen=='edit',mt=edit?.8:.92,mb=edit?.8:.92;for(let i=0;i<18;i++){const d=(lo+hi)/2;cam.position.copy(c).addScaledVector(dir,d);cam.lookAt(c);cam.updateMatrixWorld();const ok=cs.every(v=>{const q=v.clone().project(cam);return Math.abs(q.x)<.94&&q.y<mt&&q.y>-mb&&q.z<1});ok?hi=d:lo=d}
  cam.position.copy(c).addScaledVector(dir,hi);ctl.enableRotate=!topView;ctl.update();
  sun.position.set(A.w/2-5,13,A.d/2+4.5);sun.target.position.set(A.w/2,0,A.d/2);const s=Math.max(A.w,A.d)/2+2.5,k=sun.shadow.camera;k.left=-s;k.right=s;k.top=s;k.bottom=-s;k.far=34;k.updateProjectionMatrix();R.shadowMap.needsUpdate=true;cut();draw()}
const ro=new ResizeObserver(()=>{const b=$('stage');const w=b.clientWidth,h=b.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();frame(true)});
function mood(){hemi.intensity=night?.3:.56;hemi.color.set(night?'#b9b4ee':'#ffffff');sun.intensity=night?.2:.72;sun.color.set(night?'#8fa0ff':'#fff3df');$('stage').style.background=night?'#2b1230':'';$('night').textContent=night?'Daylight':'Evening';place()}

/* ---------- pointer: select, drag, tap walls, doors and floors ---------- */
const ray=new THREE.Raycaster,ptr=new THREE.Vector2,ground=new THREE.Plane(new THREE.Vector3(0,1,0),0),pv=new THREE.Vector3;let drag=null,down=null;
function aim(e){const b=cv.getBoundingClientRect();ptr.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(ptr,cam)}
const seen=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
function pick(){const h=ray.intersectObjects([furn,shell],true).filter(h=>seen(h.object));let it=null,first=h[0];for(const q of h){let o=q.object;while(o&&o.userData.item===undefined)o=o.parent;if(o){if(q===first||!it)it={i:o.userData.item,q};break}else break}
  return{it,first}}
$('stage').addEventListener('pointerdown',e=>{if(e.target!==cv||screen!='edit'||!e.isPrimary||e.button)return;aim(e);const p=pick(),by=p.it&&live&&holder(S.items[p.it.i]);if(by)return say(`${by.name} is moving this`);down={x:e.clientX,y:e.clientY,p};
  if(p.it){ctl.enabled=false;const it=S.items[p.it.i];ray.ray.intersectPlane(ground,pv);drag={i:p.it.i,dx:it[1]-pv.x,dz:it[2]-pv.z,moved:false,rs:riders(it),grab:onTop(BY[it[0]])?p.it.q.point.clone():null,y0:0};if(drag.grab){const b=under(it);drag.y0=drag.grab.y-(b?topOf(BY[b[0]]):0);drag.on=b;drag.gx=it[1]-drag.grab.x;drag.gz=it[2]-drag.grab.z}try{cv.setPointerCapture(e.pointerId)}catch{}}},true);
cv.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;if(!drag.moved&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<5)return;if(!drag.moved){drag.moved=true;select(drag.i);looking()}
  aim(e);const it=S.items[drag.i];if(drag.grab&&lift(it)){place();return shareDrag()}if(!ray.ray.intersectPlane(ground,pv))return;carry(it,()=>{it[1]=pv.x+drag.dx;it[2]=pv.z+drag.dz;keepIn(it)},drag.rs);place();shareDrag()});
// Follow the pointer at table height: true when the item lands on a piece of furniture
function lift(it){const pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),at=y=>{pl.constant=-(y+drag.y0);return ray.ray.intersectPlane(pl,pv)&&[pv.x+drag.gx,pv.z+drag.gz]};
  for(const b of S.items.filter(o=>o!==it&&BY[o[0]]&&holds(BY[o[0]])).sort((a,b)=>topOf(BY[b[0]])-topOf(BY[a[0]]))){const c=at(topOf(BY[b[0]]));if(c&&inside(b,c[0],c[1],.08)){it[1]=c[0];it[2]=c[1];if(b!==drag.on&&BY[it[0]].t=='tv')it[3]=b[3];drag.on=b;settle(it,b);return true}}
  const c=at(0);if(!c)return false;it[1]=c[0];it[2]=c[1];keepIn(it);return true}
function up(e){if(!down||!e.isPrimary)return;const d=down,g=drag;down=drag=null;ctl.enabled=true;
  if(g?.moved){it3(S.items[g.i]);commit();tool();looking();return}
  if(e.type=='pointercancel'||Math.hypot(e.clientX-d.x,e.clientY-d.y)>5)return;
  if(d.p.it)return select(d.p.it.i);select(-1);const o=d.p.first?.object;if(!o)return;
  if(o.userData.door!==undefined){doorSel=o.userData.door;tab='doors';panel()}
  else if(o.userData.wall){const n=d.p.first.face.normal,[a,sa,b,sb]=o.userData.wall,A=n.x+n.z<-.5&&a,B=n.x+n.z>.5&&b;const k=A?[a,sa]:B?[b,sb]:null;if(k){room=k[0];wallSel=k.join(':');tab='paint';cut();draw();chips();panel()}}
  else if(o.userData.room){room=o.userData.room;wallSel='';chips();cut();draw();if(tab!='shop')panel()}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
const it3=it=>{it[1]=+it[1].toFixed(3);it[2]=+it[2].toFixed(3)};
function select(i){sel=i;if(i>=0){const r=roomAt(S.items[i][1],S.items[i][2]);if(r&&room&&r[0]!=room){room=r[0];chips();cut()}}outline();draw();tool();looking()}

/* ---------- placing furniture ---------- */
// a free place on top of b, or nothing
function perch(id,b){const p=BY[id],q=BY[b[0]],m=Math.max(0,(q.w-p.w)/2-.04);for(const u of p.t=='tv'?[0,m,-m]:q.w>.8?[m,-m,m/2,-m/2,0]:[m*.3,-m,m]){const[x,z]=spin(u,0,b[3]),it=[id,b[1]+x,b[2]+z,b[3]];if(under(it)===b&&!clash(it,-1))return it}}
function spot(id){const p=BY[id],A=APTS[S.apt];
  if(onTop(p)&&S.items[sel]){const s=S.items[sel],b=onTop(BY[s[0]])?under(s):holds(BY[s[0]])?s:null,it=b&&perch(id,b);if(it)return it}
  const rs=room?[A.rooms.find(r=>r[0]==room)]:[...A.rooms].sort((a,b)=>score(b)-score(a));
  function score(r){const k=r[0];return({bed:/bed/,bunk:/bed[23]/,kids:/bed[23]/,ward:/bed/,draw:/bed/,bath:/bath/,kitchen:/kitchen/,hall:/entry|hall/}[p.cat]?.test(k)?9:0)+(/desk|office/.test(p.t)&&/study|bed/.test(k)?(k=='study'?9:7):0)+(k=='living'?5:0)}
  const bare=(q,ro,o)=>{const x=ro==90?q[2]-.1:ro==-90?q[2]+q[4]+.1:q[2]+q[4]/2+o,z=ro==0?q[3]-.1:ro==180?q[3]+q[5]+.1:q[3]+q[5]/2+o,k=rid(x,z);return A.open.includes(q[0]+'|'+k)||A.open.includes(k+'|'+q[0])};
  const block=(it)=>A.doors.some(([x,z,d,w])=>{const e=ext(p,it[3]),bw=d=='h'?w/2:.75,bd=d=='h'?.75:w/2;return Math.abs(x-it[1])<e[0]+bw-.02&&Math.abs(z-it[2])<e[1]+bd-.02});
  const ok=it=>{const[x,z]=[it[1],it[2]];keepIn(it);return Math.abs(x-it[1])<.02&&Math.abs(z-it[2])<.02&&!clash(it,-1)&&!block(it)};
  for(const r of rs){const[, ,x,z,w,d]=r,cx=x+w/2,cz=z+d/2,g=T/2+.01;
    if(p.t=='rug'){const f=(w<d)==(p.w<p.d)?0:90;return keepIn([id,cx,cz,f])}
    if(onTop(p)){const like=p.t=='tv'?/^bench$/:/^(night|table|round|tulip|desk|deskt|ldesk|drawers)$/,n=o=>like.test(BY[o[0]].t)?0:1;
      for(const b of S.items.filter(o=>{const q=BY[o[0]];return q&&holds(q)&&q.h<1.1&&(p.t!='tv'||q.w>p.w*.75)&&roomAt(o[1],o[2])==r}).sort((a,b)=>n(a)-n(b))){const it=perch(id,b);if(it)return it}
      if(!room)continue}
    if(SEAT.test(p.t))for(const t of S.items){const q=BY[t[0]];if(!q||roomAt(t[1],t[2])!=r)continue;const work=/desk/.test(q.t),bar=q.h>.88;if(!(p.t=='office'?work:p.h>.6&&/stool/.test(p.t)?bar&&TAB.test(q.t):/^(table|tulip|desk|deskt)$/.test(q.t)&&q.h>.6&&!bar))continue;
      const a=t[3]*Math.PI/180,L=q.w>1.25&&!work,o=q.w/4,D=q.d/2+p.d/2-.12,W=q.w/2+p.d/2-.12;
      for(const[u,v,ro]of work?[[0,q.t=='ldesk'?.1:D,180]]:[...(L?[[-o,D,180],[o,D,180],[-o,-D,0],[o,-D,0]]:[[0,D,180],[0,-D,0]]),[-W,0,90],[W,0,-90]]){const it=[id,t[1]+u*Math.cos(a)+v*Math.sin(a),t[2]-u*Math.sin(a)+v*Math.cos(a),(t[3]+ro+360)%360];if(ok(it))return it}}
    const mid=/^(table|round|tulip|island)$/.test(p.t);if(mid)for(let k=0;k<1.6;k+=.2)for(let a=0;a<8;a++){const it=[id,cx+Math.cos(a*.785)*k,cz+Math.sin(a*.785)*k,w<d&&p.w>p.d?90:0];if(ok(it))return it}
    const c=[];for(const[ro,len]of[[0,w],[90,d],[180,w],[-90,d]]){const L=len/2-p.w/2-g;if(L<0)continue;for(let k=0;k<=L+.001;k+=.12)for(const s of k?[1,-1]:[1]){const o=s*k,b=p.d/2+g;c.push([(p.w<.7?L-k:k)+(len<p.w*1.2?.3:0)+(bare(r,ro,o)?4:0),ro==0?[id,cx+o,z+b,0]:ro==180?[id,cx+o,z+d-b,180]:ro==90?[id,x+b,cz+o,90]:[id,x+w-b,cz+o,-90]])}}
    c.sort((a,b)=>a[0]-b[0]);for(const[,it]of c)if(ok(it))return it}
  return onTop(p)&&!room?(room='living',(v=>(room='',v))(spot(id))):null}
function add(id){let it=spot(id);const p=BY[id];if(!it){const r=room?APTS[S.apt].rooms.find(q=>q[0]==room):APTS[S.apt].rooms.find(q=>q[0]=='living');it=keepIn([id,r[2]+r[4]/2,r[3]+r[5]/2,0]);say(`No free spot for ${p.n}. It's in the middle, so drag it where you want.`)}
  else{const b=onTop(p)&&under(it);say(b?`${p.n} placed on ${BY[b[0]].n}`:`${p.n} added to ${roomAt(it[1],it[2])[1].toLowerCase()}${onTop(p)?'. Drag it onto a table or counter.':''}`)}it3(it);S.items.push(it);select(S.items.length-1);place();commit()}
function turn(d){const it=S.items[sel];carry(it,()=>{it[3]=(it[3]+d+360)%360;keepIn(it);it3(it)});place();commit();tool()}
function remove(){const n=BY[S.items[sel][0]].n;S.items.splice(sel,1);sel=-1;place();commit();tool();say(n+' removed')}
function copy(){const id=S.items[sel][0],r=S.items[sel][3],k=room;room=roomAt(S.items[sel][1],S.items[sel][2])[0];add(id);room=k}
function tool(){const t=$('tool'),it=S&&S.items[sel];t.hidden=!it||screen!='edit';if(t.hidden)return;const p=BY[it[0]],c=clash(it,sel);
  t.innerHTML=`<p><b>${esc(p.n)}</b><span>${c?'Overlaps '+esc(BY[c[0]].n):p.p?rm(p.p):'Free'}</span></p>${p.g.length>1?`<small class="col">${esc(p.v)}</small>`:''}${dots(p,'col')}<div><button data-a="l">Turn left</button><button data-a="r">Turn right</button><button data-a="c">Copy</button><button data-a="d">Remove</button><button data-a="x">Done</button></div>`}
$('tool').onclick=e=>{const k=e.target.closest('[data-col]');k?recolour(k.dataset.col):({l:()=>turn(45),r:()=>turn(-45),c:copy,d:remove,x:()=>select(-1)})[e.target.dataset.a]?.()};
let tt;function say(m){const t=$('toast');t.textContent=m;t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',2600)}

/* ---------- pictures ---------- */
const pics={};let pr;
function pic(id){if(pics[id])return pics[id];if(!pr){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(320,240,false);r.outputEncoding=THREE.sRGBEncoding;const s=new THREE.Scene,l=new THREE.DirectionalLight('#fff6e6',.95);l.position.set(-2,4,3);s.add(l,new THREE.HemisphereLight('#ffffff','#e0c9a8',.75));pr={r,s,c:new THREE.PerspectiveCamera(22,4/3,.1,60)}}
  const g=model(id),b=new THREE.Box3().setFromObject(g),c=b.getCenter(new THREE.Vector3),z=b.getSize(new THREE.Vector3),rug=BY[id].t=='rug';pr.s.add(g);const v=new THREE.Vector3(.55,rug?1.5:.5,1).normalize();
  let d=1;const cs=[];for(const i of[0,1])for(const j of[0,1])for(const k of[0,1])cs.push(new THREE.Vector3(i?b.max.x:b.min.x,j?b.max.y:b.min.y,k?b.max.z:b.min.z));
  for(;d<40;d*=1.06){pr.c.position.copy(c).addScaledVector(v,d);pr.c.lookAt(c);pr.c.updateMatrixWorld();if(cs.every(q=>{const n=q.clone().project(pr.c);return Math.abs(n.x)<.92&&Math.abs(n.y)<.92}))break}
  pr.r.render(pr.s,pr.c);pr.s.remove(g);return pics[id]=pr.r.domElement.toDataURL('image/png')}
function plan(s){const A=APTS[s.apt],col=v=>/^#[0-9a-f]{3,8}$/i.test(v)?v:'#ddd';
  return`<svg class="plan" viewBox="-.2 -.2 ${A.w+.4} ${A.d+.4}" aria-hidden="true">${A.rooms.map(([id,,x,z,w,d])=>`<rect x="${x}" y="${z}" width="${w}" height="${d}" fill="${FLOORS.find(f=>f[0]==s.rooms[id]?.floor)?.[2]||'#d3ab78'}"/><rect x="${x+.17}" y="${z+.17}" width="${w-.34}" height="${d-.34}" fill="none" stroke="${col(s.rooms[id]?.wall)}" stroke-width=".2"/>`).join('')}${[...s.items].sort((a,b)=>(BY[b[0]]?.t=='rug')-(BY[a[0]]?.t=='rug')).map(i=>{const p=BY[i[0]];return p?`<rect x="${-p.w/2}" y="${-p.d/2}" width="${p.w}" height="${p.d}" rx=".08" fill="${p.c[0]}" stroke="#0004" stroke-width=".04" transform="translate(${+i[1]} ${+i[2]}) rotate(${-i[3]})"/>`:''}).join('')}${A.rooms.map(([,,x,z,w,d])=>`<rect x="${x}" y="${z}" width="${w}" height="${d}" fill="none" stroke="#33122f" stroke-width=".1"/>`).join('')}</svg>`}

/* ---------- side panel ---------- */
const size=p=>{const q=p.cm.map((v,i)=>v[0]=='~'?'':v+(p.t=='rug'?'':' '+'WDH'[i])).filter(Boolean).slice(0,p.t=='rug'?2:3);return q.length?q.join(' × ')+' cm':''};
// Product pictures are drawn two per frame so that long lists open at once
let pq=[];function lazy(){pq=[...document.querySelectorAll('img[data-pic]')];if(pq.length)requestAnimationFrame(pump)}
function pump(){for(let i=0;i<2&&pq.length;i++){const m=pq.shift();if(m.isConnected&&m.dataset.pic){m.src=pic(m.dataset.pic);m.removeAttribute('data-pic')}}if(pq.length)requestAnimationFrame(pump)}
const img=id=>pics[id]?`<img alt="" src="${pics[id]}">`:`<img alt="" data-pic="${id}" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">`;
const sw=(arr,cur,act)=>`<div class="sw">${arr.map(([n,c])=>`<button data-${act}="${c}" aria-pressed="${c==cur}"><i style="background:${c||'repeating-linear-gradient(45deg,#fff 0 6px,#ddd 6px 12px)'}"></i>${n}</button>`).join('')}</div>`;
function chips(){$('rooms').innerHTML=[['','Whole home'],...APTS[S.apt].rooms].map(r=>`<button data-r="${r[0]}" aria-pressed="${r[0]==room}">${r[1]}</button>`).join('');$('rooms').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})}
// colour choices: the dots on a card and on the bar of the selected item
const picked=new Map,dot=p=>{const[a,b]=p.c;return/^(poang|bed|bunk|loft|shell|soft|office|barstool)$/.test(p.t)&&b?`linear-gradient(135deg,${a} 60%,${b} 60%)`:a};
const dots=(p,act)=>p.g.length<2?'':`<div class="dots">${p.g.map(q=>`<button data-${act}="${q.id}" aria-pressed="${q==p}" aria-label="${esc(q.v)}, ${rm(q.p)}" title="${esc(q.v)}, ${rm(q.p)}"><i style="background:${dot(q)}"></i></button>`).join('')}</div>`;
function recolour(id){const it=S.items[sel];if(!it||it[0]==id)return;it[0]=id;const p=BY[id];picked.set(p.g,p);place();commit();tool();if(tab=='shop')shopGrid();say(`${p.n} in ${p.v}, ${rm(p.p)}`)}
function shopGrid(){const q=query.trim().toLowerCase(),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const L=ITEMS.filter(i=>q?norm(i.n+' '+i.s+' '+CATS.find(c=>c[0]==i.cat)[1]).includes(norm(q)):i.cat==cat);
  // one card per product; its other colours are the dots under it
  const G=[...new Set(L.map(p=>p.g))].map(g=>{const f=g.filter(p=>L.includes(p));return[g,f.includes(picked.get(g))?picked.get(g):f[0]]}),n=more?G.length:40;
  $('grid').innerHTML=G.slice(0,n).map(([g,p])=>`<div class="card"><button data-add="${p.id}">${img(p.id)}<b>${esc(p.n)}</b><span>${esc(p.s)}</span><small>${size(p)}</small><strong>${p.p?rm(p.p):'Free'}</strong></button>${dots(p,'pick')}</div>`).join('')||'<p>Nothing matches. Try "sofa", "lamp" or "white".</p>';$('more').hidden=G.length<=n;$('more').textContent=`Show all ${G.length}`;$('count').textContent=q?`${G.length} found`:'';lazy()}
function panel(){if(screen!='edit')return;$('tabs').innerHTML=[['shop','Furnish'],['paint','Paint'],['floor','Floors'],['doors','Doors'],['list','List']].map(t=>`<button data-t="${t[0]}" aria-selected="${tab==t[0]}">${t[1]}</button>`).join('');
  const P=$('panel'),A=APTS[S.apt],R1=A.rooms.find(r=>r[0]==room);
  if(tab=='shop'){P.innerHTML=`<input id="q" type="search" placeholder="Search furniture" aria-label="Search furniture" value="${esc(query)}"><select id="cat" aria-label="Category">${CATS.map(c=>`<option value="${c[0]}" ${c[0]==cat?'selected':''}>${c[1]} (${new Set(ITEMS.filter(i=>i.cat==c[0]).map(i=>i.g)).size})</option>`).join('')}</select><small id="count"></small><div id="grid" class="grid"></div><button id="more" data-more="1"></button>`;shopGrid();$('q').oninput=e=>{query=e.target.value;more=false;shopGrid()};$('cat').onchange=e=>{cat=e.target.value;query=$('q').value='';more=false;shopGrid();P.scrollTop=0}}
  if(tab=='paint'){const sc=room?(scope=='wall'&&!wallSel?'room':scope):'all',cur=sc=='wall'?wallCol(...wallSel.split(':')):room?S.rooms[room].wall:'';
    P.innerHTML=`<h3>Paint ${sc=='all'?'every room':sc=='wall'?'one wall in the '+R1[1].toLowerCase():'the '+R1[1].toLowerCase()}</h3><div class="seg"><button data-s="wall" aria-pressed="${sc=='wall'}" ${wallSel?'':'disabled'}>This wall</button><button data-s="room" aria-pressed="${sc=='room'}" ${room?'':'disabled'}>This room</button><button data-s="all" aria-pressed="${sc=='all'}">Whole home</button></div><p style="margin:10px 0"><small>${room?'Tap another wall in the picture to switch.':'Tap a wall in the picture to paint just that wall or room.'}</small></p>${sw(PAINT,cur,'p')}<label class="own" for="own"><input type="color" id="own" value="${cur||'#f5f2ec'}">Mix your own color</label>`;$('own').onchange=e=>paint(e.target.value)}
  if(tab=='floor'){P.innerHTML=`<h3>Floor for ${R1?'the '+R1[1].toLowerCase():'every room'}</h3><p style="margin-bottom:10px"><small>Tap a floor in the picture to pick a room.</small></p><div class="sw">${FLOORS.map(f=>`<button data-f="${f[0]}" aria-pressed="${room&&S.rooms[room].floor==f[0]}"><i style="background-image:url(${floorPic(f[0])})"></i>${f[1]}</button>`).join('')}</div>`}
  if(tab=='doors'){const d=A.doors[doorSel]?doorSel:doorSel=0,cur=door(d);P.innerHTML=`<h3>Which door</h3><div class="seg">${A.doors.map((q,i)=>`<button data-d="${i}" aria-pressed="${i==d}">${esc(doorName(q,i))}</button>`).join('')}</div><h3>Style</h3><div class="seg">${DOORS.filter(s=>d||s[0]!='none').map(s=>`<button data-ds="${s[0]}" aria-pressed="${s[0]==cur.s}">${s[1]}</button>`).join('')}</div><h3>Color</h3>${sw(DCOL,cur.c,'dc')}<p style="margin-top:12px"><button data-every="1">Use this on every inside door</button></p><h3>Curtains</h3>${sw(CURT,S.curt,'cu')}`}
  if(tab=='list'){const m={};S.items.forEach(i=>{const p=BY[i[0]];if(p?.p)m[p.id]=(m[p.id]||0)+1});const k=Object.keys(m);P.innerHTML=k.length?`<div class="sum"><span>Total</span><span>${rm(total(S))}</span></div>${k.map(id=>{const p=BY[id];return`<div class="row">${img(id)}<div><b>${esc(p.n)}</b>${m[id]>1?' × '+m[id]:''}<span>${esc(p.s)}</span><a href="https://www.ikea.com/my/en/p/${p.u}/" target="_blank" rel="noopener">See on IKEA</a></div><b>${rm(p.p*m[id])}</b></div>`}).join('')}<p style="margin-top:12px"><small>Prices are from ikea.com/my, late September to December 2026. Check the product page for price and stock before you buy.</small></p>`:'<h3>Your shopping list is empty</h3><p>Every IKEA piece you place shows up here with its price and a link.</p>';lazy()}}
const fp={};function floorPic(id){return fp[id]??=(()=>{const c=document.createElement('canvas');c.width=152;c.height=92;c.getContext('2d').drawImage(floorMat(id).map.image,0,0,380,230,0,0,152,92);return c.toDataURL('image/jpeg',.85)})()}
function doorName([x,z,d],i){if(!i)return'Front door';const a=d=='h'?[rid(x,z-.1),rid(x,z+.1)]:[rid(x-.1,z),rid(x+.1,z)],n=a.find(r=>!/entry|hall|living/.test(r))||a[0];return APTS[S.apt].rooms.find(r=>r[0]==n)[1]}
function paint(c){const sc=room?(scope=='wall'&&!wallSel?'room':scope):'all';if(sc=='wall')S.walls[wallSel]=c;else{for(const r of sc=='room'?[room]:Object.keys(S.rooms)){S.rooms[r].wall=c;for(const k in S.walls)if(k.startsWith(r+':'))delete S.walls[k]}}build();commit();panel()}
$('panel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,y=$('panel').scrollTop,re=()=>{build();commit();panel();$('panel').scrollTop=y};
  if(d.add)add(d.add);else if(d.pick){const p=BY[d.pick];picked.set(p.g,p);shopGrid();$('grid').querySelector(`[data-pick="${p.id}"]`)?.focus({preventScroll:true})}else if(d.more){more=true;shopGrid()}else if(d.s){if(d.s=='all'){room='';wallSel='';chips();cut();draw()}scope=d.s=='all'?'room':d.s;panel()}else if(d.p){paint(d.p);$('panel').scrollTop=y}
  else if(d.f){(room?[room]:Object.keys(S.rooms)).forEach(r=>S.rooms[r].floor=d.f);re()}else if(d.d){doorSel=+d.d;panel()}
  else if(d.ds){S.doors[doorSel]={...door(doorSel),s:d.ds};re()}else if(d.dc){S.doors[doorSel]={...door(doorSel),c:d.dc};re()}
  else if(d.every){const v=door(doorSel);APTS[S.apt].doors.forEach((_,i)=>{if(i)S.doors[i]={...v}});re();say('Every inside door updated')}else if(d.cu!==undefined){S.curt=d.cu;re()}};
$('tabs').onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;if(t=='paint'&&wallSel&&scope!='wall')scope='room';panel();$('panel').scrollTop=0}};
$('rooms').onclick=e=>{const r=e.target.dataset.r;if(r===undefined)return;room=r;wallSel='';sel=-1;tool();outline();chips();frame(!topView);if(tab!='shop')panel()};
$('walls').onclick=()=>{lowWalls=!lowWalls;$('walls').textContent=lowWalls?'Walls up':'Walls down';cut();draw()};
// < and > slide the view sideways, however it is turned. Distance and angle stay the same, so zoom is untouched. Tap for a step, hold to keep going.
let pan=0,left=0,last=0;const side=new THREE.Vector3;
function slide(now){const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!S||screen!='edit')pan=left=0;if(!pan&&!left)return;
  const far=cam.position.distanceTo(ctl.target),A=APTS[S.apt],v=pan||Math.sign(left),n=Math.min(pan?1e9:Math.abs(left),dt*.42)*v;if(!pan)left-=n;else left=Math.sign(left)*Math.max(0,Math.abs(left)-Math.abs(n));
  side.setFromMatrixColumn(cam.matrix,0).setY(0).normalize().multiplyScalar(n*far);const out=(x,z)=>Math.max(0,-x,x-A.w)+Math.max(0,-z,z-A.d),t=ctl.target;
  if(out(t.x+side.x,t.z+side.z)>out(t.x,t.z)+1e-6)left=0;else{t.add(side);cam.position.add(side);ctl.update();cut();draw()}
  requestAnimationFrame(slide)}
function nudge(d,hold){const idle=!pan&&!left;pan=hold?d:0;left=d*.09;if(idle){last=performance.now();requestAnimationFrame(slide)}}
for(const[id,d]of[['goleft',-1],['goright',1]]){const b=$(id);b.onpointerdown=e=>{if(e.button)return;try{b.setPointerCapture(e.pointerId)}catch{}nudge(d,true)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>pan=0;b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(!e.detail)nudge(d)}}
$('top').onclick=()=>{topView=!topView;$('top').textContent=topView?'3D view':'Top view';frame()};
$('night').onclick=()=>{night=!night;mood()};
$('undo').onclick=()=>step(-1);$('redo').onclick=()=>step(1);
$('title').onchange=e=>{S.title=e.target.value.trim()||'My home';e.target.value=S.title;commit()};
addEventListener('keydown',e=>{if(screen!='edit'||$('dlg').open||/INPUT|SELECT/.test(e.target.tagName))return;const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&k=='z'){e.preventDefault();step(e.shiftKey?1:-1);return}if((e.ctrlKey||e.metaKey)&&k=='s'){e.preventDefault();save();return}
  if(sel<0||e.ctrlKey||e.metaKey)return;const m={arrowleft:[-.05,0],arrowright:[.05,0],arrowup:[0,-.05],arrowdown:[0,.05]}[k];
  if(m){e.preventDefault();const it=S.items[sel];carry(it,()=>{it[1]+=m[0];it[2]+=m[1];keepIn(it);it3(it)});place();commit();tool()}else if(k=='r')turn(e.shiftKey?-45:45);else if(k=='delete'||k=='backspace'){e.preventDefault();remove()}else if(k=='escape')select(-1)});

/* ---------- saved homes, kept in this browser ---------- */
homes=store.get('homes',[]);
const okHome=h=>h&&APTS[h.state?.apt]&&Array.isArray(h.state.items)&&h.state.rooms;
function save(quiet){const s=plain(),at=Date.now(),old=homes.find(h=>h.id==s.id),str=JSON.stringify(s);let past=old?.past||[];if(old&&JSON.stringify(old.state)!=str)past=[{at:old.at,state:old.state},...past].slice(0,15);
  const h={id:s.id,title:s.title,player,at,state:s,past,room:live?.code};homes=[h,...homes.filter(x=>x.id!=s.id)];store.set('homes',homes);if(quiet!==true)say(live?'Saved to My homes. The room is saved for everyone too':'Saved to My homes on this device')}
// a shared home in the list follows the room for as long as this player is in it
function keep(){const h=live&&homes.find(x=>x.id==S.id);if(!h)return;Object.assign(h,{title:S.title,at:Date.now(),state:plain()});store.set('homes',homes)}
addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>{if(document.hidden)keep()});
// homes that friends saved before rooms were remembered have the code in their id
const roomOf=h=>h.room||h.id?.match(/^r([A-HJ-NP-Z2-9]{6})/)?.[1]||'';
const when=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const pcs=s=>{const n=s.items.length;return n+(n==1?' piece':' pieces')};
function list(){$('list').innerHTML=homes.map(h=>`<div class="home">${plan(h.state)}<div><b>${esc(h.title)}</b><span>${esc(h.player)} · ${APTS[h.state.apt].n} · ${pcs(h.state)} · ${rm(total(h.state))}</span><br><small>${roomOf(h)?`Shared home, room ${esc(roomOf(h))}. Last seen`:'Saved'} ${when(h.at)}</small><div class="seg">${roomOf(h)?`${shares()?`<button class="go" data-j="${esc(roomOf(h))}">Open together</button>`:''}<button data-o="${esc(h.id)}" data-copy="1">Open a copy</button>`:`<button class="go" data-o="${esc(h.id)}">Open</button>`}${h.past?.length?`<button data-h="${esc(h.id)}">History (${h.past.length})</button>`:''}<button data-x="${esc(h.id)}">${roomOf(h)?'Remove':'Delete'}</button></div></div><div class="hist" id="p-${esc(h.id)}" hidden>${(h.past||[]).map((p,i)=>`<div><span>${when(p.at)} · ${pcs(p.state)} · ${rm(total(p.state))}</span><button data-o="${esc(h.id)}" data-v="${i}">Go back to this</button></div>`).join('')}</div></div>`).join('')||'<p>No saved homes yet. Press Save while you decorate and they will be listed here.</p>'}
$('list').onclick=e=>{const d=e.target.dataset;if(d.o){const h=homes.find(x=>x.id==d.o),s=d.v?h.past[+d.v].state:h.state;$('dlg').close();player=h.player;const c=JSON.parse(JSON.stringify(s));if(roomOf(h))c.id=newId();open(c);if(roomOf(h))say('This is your own copy. The room has not changed.');else if(d.v)say('Earlier version opened. Press Save to keep it.')}
  else if(d.j){if(live?.code==d.j)return $('dlg').close();player=store.get('player','')||homes.find(h=>roomOf(h)==d.j)?.player||'Player';joinRoom(d.j)}
  else if(d.h){const p=$('p-'+d.h);p.hidden=!p.hidden}else if(d.x){if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent=e.target.textContent=='Remove'?'Tap again to remove from your list':'Tap again to delete';return}homes=homes.filter(h=>h.id!=d.x);store.set('homes',homes);list();saved();}};
$('save').onclick=save;$('homes').onclick=()=>{keep();$('hmsg').textContent='';list();$('dlg').showModal()};$('dx').onclick=()=>$('dlg').close();
$('fresh').onclick=()=>{$('dlg').close();player?choose():go('start')};$('switch').onclick=()=>{$('dlg').close();go('start');demo();$('name').focus()};
function saved(){const d=store.get('draft',null),n=homes.length;$('saved').innerHTML=(d&&okHome({state:d.state})?`<button data-k="draft">Continue ${esc(d.state.title)}${shares()&&roomOf({room:d.room,id:d.state.id})?' together':''}</button>`:'')+(n?`<button data-k="homes">My homes (${n})</button>`:'')}
$('saved').onclick=e=>{const k=e.target.dataset.k;if(k=='homes'){$('hmsg').textContent='';list();$('dlg').showModal()}else if(k){const d=store.get('draft');player=d.player||'';const c=roomOf({room:d.room,id:d.state.id});if(c&&shares())joinRoom(c);else{if(c)d.state.id=newId();open(d.state)}}};

/* ---------- screens ---------- */
function go(s){if(s!='edit')leaveRoom();screen=s;document.body.dataset.screen=s;sel=-1;tool();if(s=='start')saved()}
function show(s){S=s;room='';wallSel='';sel=-1;build();frame()}
function demo(){show(JSON.parse(JSON.stringify(DEMO)))}
let pickApt='1';
function choose(){go('choose');$('hi').textContent=`Hi ${player}, where will you live?`;$('apts').innerHTML=Object.entries(APTS).map(([k,A])=>`<button class="apt" data-apt="${k}">${plan(fresh(k))}<span><b>${A.n}</b>${A.s}<br><small>${Math.round(A.w*A.d*10.764)} sq ft</small></span></button>`).join('');pre(pickApt)}
function pre(k){pickApt=k;$('apts').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.apt==k));show(fresh(k))}
$('apts').onclick=e=>{const b=e.target.closest('button');if(b)pre(b.dataset.apt)};
$('movein').onclick=()=>open(fresh(pickApt));$('back').onclick=()=>{go('start');demo()};
$('who').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;player=n;store.set('player',n);invite?joinRoom(invite):choose()};
let invite='';const asked=()=>{const c=Together.tidy(location.hash.match(/^#room=(.+)/)?.[1]||'');return Together.CODE.test(c)?c:''};
function invited(c){invite=c;$('who').querySelector('button').textContent=c?`Join room ${c}`:'Start decorating';$('intro').textContent=c?'A friend invited you to decorate their home together. Type your name to join.':INTRO;$('join').hidden=!!c;$('solo').hidden=!c}
const INTRO=$('intro').textContent;
$('join').onsubmit=e=>{e.preventDefault();const c=Together.tidy($('code').value),n=$('name').value.trim();if(!n)return $('name').reportValidity();if(!Together.CODE.test(c)){$('jmsg').textContent='A room code has 6 letters and numbers.';return}player=n;store.set('player',n);joinRoom(c)};
$('solo').onclick=()=>{invited('');history.replaceState(null,'',location.href.split('#')[0])};
$('together').onclick=()=>{$('tgmsg').textContent='';room2();$('tg').showModal()};$('tgx').onclick=()=>$('tg').close();$('tgstart').onclick=startRoom;
$('tgcopy').onclick=async()=>{try{await navigator.clipboard.writeText(link());$('tgmsg').textContent='Link copied. Send it to your friends.'}catch{$('tglink').select();$('tgmsg').textContent='Press and hold the link to copy it.'}};
$('tgleave').onclick=()=>{leaveRoom();hist=[];hi=-1;commit();$('tg').close();say('You left the room. It is still in My homes, and this is now your own copy.')};
function open(s){leaveRoom();go('edit');hist=[];hi=-1;tab='shop';query='';doorSel=0;topView=false;$('top').textContent='Top view';show(s);$('title').value=s.title;chips();panel();commit()}
function boot(){$('name').value=store.get('player','');saved();demo();ro.observe($('stage'));room2();
  if(typeof Together=='undefined'||!Together.ready){$('join').hidden=true;return}
  const c=asked();invited(c);addEventListener('hashchange',()=>{const n=asked();if(n&&n!=live?.code){go('start');demo();invited(n)}});
  // a refresh in the middle of a shared game goes straight back in
  let back='';try{back=sessionStorage.homedecoRoom}catch{}if(c&&back==c&&(player=store.get('player','')))joinRoom(c)}
boot();
}
