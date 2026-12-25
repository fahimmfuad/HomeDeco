// Decorate together: several players share one home through a Firebase Realtime Database.
// Everything in a home is kept as short pieces of text, one per path, so two players can change different things at once.
const Together=(()=>{
const ALPHA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',CODE=/^[A-HJ-NP-Z2-9]{6}$/,COLORS=['#2f6fd6','#16803c','#b0359a','#c2570c','#0e7c86','#7a4be0','#a16207','#be123c'];
const cfg=typeof firebaseConfig=='object'&&firebaseConfig,ready=!!(cfg&&cfg.apiKey&&cfg.databaseURL&&location.protocol!='file:');
const rand=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(v=>ALPHA[v%32]).join('');
const tidy=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');

/* ---------- a home as paths ---------- */
let made=0;const key=()=>'k'+Date.now().toString(36)+(made++%1296).toString(36).padStart(2,'0')+rand(3).toLowerCase();
function flat(S){const f={title:S.title,curt:S.curt||''};
  for(const r in S.rooms){f[`rooms/${r}/wall`]=S.rooms[r].wall;f[`rooms/${r}/floor`]=S.rooms[r].floor}
  for(const w in S.walls)f['walls/'+w]=S.walls[w];
  for(const d in S.doors)f['doors/d'+d]=S.doors[d].s+'|'+S.doors[d].c;
  for(const it of S.items){it[4]??=key();f['items/'+it[4]]=[it[0],+it[1].toFixed(3),+it[2].toFixed(3),it[3]].join('|')}
  return f}
// Other players' data is checked before it is used: anything unexpected is left out
const HEX=/^#[0-9a-f]{3,8}$/i;
function clean(v,apt){const f={},A=APTS[apt],put=(k,x,ok)=>{if(typeof x=='string'&&ok(x))f[k]=x};v=v||{};
  put('title',v.title,x=>x.length<=40);put('curt',v.curt,x=>!x||HEX.test(x));
  for(const[r]of A.rooms){const q=v.rooms?.[r]||{};put(`rooms/${r}/wall`,q.wall,x=>HEX.test(x));put(`rooms/${r}/floor`,q.floor,x=>FLOORS.some(f=>f[0]==x));for(const s of'nsew')put(`walls/${r}:${s}`,v.walls?.[r+':'+s],x=>HEX.test(x))}
  A.doors.forEach((_,i)=>put('doors/d'+i,v.doors?.['d'+i],x=>{const[s,c]=x.split('|');return DOORS.some(d=>d[0]==s)&&HEX.test(c)}));
  for(const k of Object.keys(v.items||{}).sort())if(/^\w{1,24}$/.test(k))put('items/'+k,v.items[k],x=>{const[id,a,b,r]=x.split('|');return Object.hasOwn(BY,id)&&[a,b,r].every(n=>n!==undefined&&n!==''&&isFinite(n))&&+a>=-1&&+a<=A.w+1&&+b>=-1&&+b<=A.d+1});
  return f}
// Bring S in line with f, changing it in place. Items in busy (the ones being dragged here) keep their position.
function merge(S,f,busy=[]){const now=flat(S),out={shell:false,items:false,any:false};
  for(const k of new Set([...Object.keys(now),...Object.keys(f)])){if(now[k]===f[k])continue;const[a,b,c]=k.split('/'),v=f[k];
    if(a=='items'){const i=S.items.findIndex(it=>it[4]==b),it=S.items[i];if(v===undefined)S.items.splice(i,1);else{const[id,x,z,r]=v.split('|');if(!it)S.items.push([id,+x,+z,+r,b]);else if(busy.includes(it))continue;else{it[0]=id;it[1]=+x;it[2]=+z;it[3]=+r}}out.items=true}
    else if(a=='title'){if(v!==undefined)S.title=v}
    else if(a=='curt'){S.curt=v||'';out.shell=true}
    else if(a=='rooms'){if(v===undefined)continue;(S.rooms[b]??={})[c]=v;out.shell=true}
    else if(a=='walls'){if(v===undefined)delete S.walls[b];else S.walls[b]=v;out.shell=true}
    else if(a=='doors'){const d=b.slice(1);if(v===undefined)delete S.doors[d];else{const[s,q]=v.split('|');S.doors[d]={s,c:q}}out.shell=true}
    out.any=true}
  if(out.items)S.items.sort((p,q)=>p[4]<q[4]?-1:p[4]>q[4]?1:0);
  return out}
const diff=(a,b)=>{const p={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(a[k]!==b[k])p[k]=b[k]??null;return p};

/* ---------- the connection ---------- */
let lib,closing;
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(Error('offline'))};document.head.append(s)});
const connect=()=>lib??=(async()=>{await closing;for(const n of['app','auth','database'])await script(`firebase/firebase-${n}-compat.js`);if(!firebase.apps.length)firebase.initializeApp(cfg);const db=firebase.database();db.goOnline();
  if(!firebase.auth().currentUser)await firebase.auth().signInAnonymously();return{db,uid:firebase.auth().currentUser.uid}})().catch(e=>{lib=null;throw e});
const soon=(p,ms=15000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error('offline')),ms))]);

async function start(S,name,on){const{db,uid}=await soon(connect());
  S.items.forEach((it,i)=>it[4]='a'+String(i).padStart(4,'0'));const home={},f=flat(S);
  for(const k in f){const p=k.split('/');let o=home;p.slice(0,-1).forEach(q=>o=o[q]??={});o[p.at(-1)]=f[k]}
  for(let n=0;;n++){const code=rand(6);try{await soon(db.ref('rooms/'+code).update({info:{apt:S.apt,host:uid,at:firebase.database.ServerValue.TIMESTAMP},home}));return enter(db,uid,code,{apt:S.apt},name,on)}catch(e){if(e.message=='offline'||n>2)throw e}}}
async function join(code,name,on){const{db,uid}=await soon(connect()),info=(await soon(db.ref(`rooms/${code}/info`).get())).val();if(!info||!APTS[info.apt])throw Error('missing');return enter(db,uid,code,info,name,on)}

async function enter(db,uid,code,info,name,on){
  const ref=db.ref('rooms/'+code),home=ref.child('home'),folk=ref.child('people'),me=folk.push(),there=(await soon(folk.get())).val()||{},taken=Object.values(there).map(p=>p.c);
  const self={u:uid,n:name.slice(0,24),c:Math.max(0,COLORS.findIndex((_,i)=>!taken.includes(i))),s:'',h:false},first=(await soon(home.get())).val();
  const room={code,info,first:clean(first,info.apt),me:me.key,people:[],online:true,
    send(p){return home.update(p).catch(()=>on.refused())},
    look(s,h){s=s||'';h=!!h;if(self.s==s&&self.h==h)return;self.s=s;self.h=h;me.update({s,h}).catch(()=>{})},
    leave(){home.off();folk.off();link.off();lib=null;return closing=(async()=>{try{await soon(me.remove(),1500)}catch{}me.onDisconnect().cancel().catch(()=>{});db.goOffline()})()}};
  const link=db.ref('.info/connected');let was=false,known=null;
  link.on('value',s=>{const v=!!s.val();if(v){me.onDisconnect().remove();me.set(self).catch(()=>{})}if(was||v){was=true;room.online=v;on.people(room)}});
  folk.on('value',s=>{const v=s.val()||{},L=Object.entries(v).filter(([,p])=>p&&typeof p.n=='string').map(([id,p])=>({id,name:p.n.slice(0,24),color:COLORS[p.c]||COLORS[0],sel:String(p.s||''),hold:!!p.h,me:id==me.key}));
    room.people=L.sort((a,b)=>b.me-a.me||(a.id<b.id?-1:1));if(known){for(const p of L)if(!p.me&&!known.has(p.id))on.joined(p.name);for(const[id,n]of known)if(id!=me.key&&!L.some(p=>p.id==id))on.left(n)}known=new Map(L.map(p=>[p.id,p.name]));on.people(room)});
  // wait until the caller holds the room before changes start to arrive
  room.listen=()=>home.on('value',s=>on.home(clean(s.val(),info.apt)));
  return room}
return{ready,CODE,tidy,flat,merge,diff,start,join}
})();
