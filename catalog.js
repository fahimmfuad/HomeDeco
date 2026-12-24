// Turns the product list in items.js into catalog entries, and holds paints, floors, doors and apartment layouts.
const COL={w:'#f4f3ef',ow:'#ebe6da',bk:'#28282b',bb:'#33261f',an:'#45484d',dg:'#55585c',g:'#8b8f93',lg:'#c3c6c8',be:'#d3c6b0',bg:'#cbc1b2',oak:'#c99e68',wo:'#dccdb2',wal:'#7a5238',pi:'#dcb27a',bi:'#dfbf90',ash:'#dcc09a',aca:'#8a5a37',bam:'#d2a866',rat:'#c08f55',st:'#b9bec2',gl:'#cfe3e6',gg:'#8b9a86',gr:'#4c7a52',bl:'#3f5f86',tq:'#7fa0a5',rb:'#8c4232',yl:'#d9a93a',pk:'#e5b6b4',or:'#d9682f',lil:'#b9a5d3'};
const CATS=[],ITEMS=[];
{let cat='',base;for(let line of IKEA.trim().split('\n')){if(line[0]=='#'){const[id,name]=line.slice(2).split('|');CATS.push([cat=id,name]);continue}
  if(line[0]=='+'){const[name,price,cols,url]=line.slice(1).split('|'),b=[...base];b[1]=b[1].replace(/, [^,]*$/,', '+name);b[2]=price;b[5]=cols;b[6]=url;line=b.join('|')}else base=line.split('|');
  const[n,s,p,size,t,cols,u,opt='']=line.split('|'),dim=size.split('x'),v=dim.map(d=>+d.replace('~','')),o={arm:/,arm/.test(cols)};
  for(const m of opt.matchAll(/([nrsgktqob])(\d+)|([pk])([a-z]+)/g))o[m[1]||m[3]]=m[2]?+m[2]:m[4];
  ITEMS.push({id:u.match(/s?\d+$/)[0],cat,n,s,p:+p,w:v[0]/100,d:v[1]/100,h:v[2]/100,t,c:cols.split(',').filter(k=>k!='arm').map(k=>COL[k]||k),u,o,cm:dim})}}
// Plain fittings that IKEA does not sell. Sizes in inches.
CATS.push(['basic','Basics (not IKEA)']);
ITEMS.push(...[
['tv','basic','TV','55 inch screen',0,48.5,9,30,'tv',['#17181b']],
['fridge','basic','Fridge','Freestanding',0,24,26,70,'fridge',['#e3e6e8']],
['stove','basic','Stove','Four burners',0,24,25,36,'stove',['#e9ebec']],
['sink','basic','Counter with sink','Base cabinet',0,40,25,36,'counter',['#f1efe9','#cfc6b8'],'','',{sink:1}],
['counter','basic','Counter','Base cabinet',0,24,25,36,'counter',['#f1efe9','#cfc6b8']],
['toilet','basic','Toilet','Standard',0,15,27,30,'toilet',['#fafafa']],
['tubb','basic','Bathtub','Standard',0,62,30,22,'bath',['#fafafa']],
['shower','basic','Shower','Glass corner cabin',0,34,34,80,'shower',['#fafafa']],
].map(([id,cat,n,s,p,w,d,h,t,c,u,e,o={}])=>({id,cat,n,s,p,w:w*.0254,d:d*.0254,h:h*.0254,t,c,u:'',o,cm:[w,d,h].map(v=>Math.round(v*2.54)+'')})));
const BY=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
// Colours: products that differ only in the colour at the end of their description belong together. p.g lists them all, p.v is the colour's name.
{const G={};for(const p of ITEMS){const i=p.s.lastIndexOf(', '),k=[p.cat,p.n,i<0?p.id:p.s.slice(0,i),p.t,p.cm].join('|');p.v=i<0?'':p.s.slice(i+2);p.g=G[k]??=[];p.g.push(p)}}
// Homes saved with the first, US catalog keep working: each old id points to the closest Malaysian product.
const OLD={glostad:'40595937',klippan:'s49010615',saltsjo:'s09599933',kivik:'s59440592',kivikl:'s19440589',poang:'s19240788',strandmon:'30359827',dyvlinge:'40623860',stefan:'60572671',lisaboc:'80457236',malm:'60506394',slattum:'80571246',neiden:'s09198515',hemnesday:'s59428118',billy:'30508653',billys:'60508642',kallax4:'20351884',kallax2:'70351886',storklinta:'70354644',alex:'40473549',tarvan:'80610808',brimnesn:'00388973',lillberget:'00354063',brimnesw:'10407928',ankarudden:'s29435969',fagel:'30453759',pax:'s49500690',besta:'s99622905',stocktv:'00586510',lacktv:'10498928',lackc:'20352987',holmerud:'20352987',borgeby:'70449402',gladom:'00411997',lisabo:'80365717',skogsta:'80491773',docksta:'s29589971',micke:'80354276',lagkapten:'s29431928',brytning:'99621920',vidja:'80309203',aktersp:'50437768',stocklamp:'40321320',barlast:'50437810',pslamp:'60608514',stoense:'00426809',lohals:'50511287',morum:'00203564',stockrug:'90610902',stripe:'00456759',landbana:'70638704',jarnvag:'70623076',fiddle:'10615277',paradise:'30610603',hovet:'50515916',lindbyn:'60597233',ikornnes:'10298397',raskog:'20637207',forhoja:'70177024',vadholma:'80359189',tornviken:'30402246',hemnesv:'s49546848',hemnesh:'40470862',vesken:'50243968'};
for(const k in OLD)BY[k]=BY[OLD[k]]||BY['s'+OLD[k]];

const PAINT=[['Chalk white','#f5f2ec'],['Linen','#e8dfcf'],['Oat','#d6c5a8'],['Mushroom','#b5a594'],['Dove gray','#c6c8ca'],['Slate','#6c757d'],['Charcoal','#3b3e43'],['Butter','#f5dd8f'],['Marigold','#eab03c'],['Apricot','#f2b48a'],['Terracotta','#c0694a'],['Tomato','#cc4433'],['Blush','#efcbc4'],['Rose','#d38c93'],['Berry','#8c3a55'],['Lilac','#c9bbdf'],['Plum','#5a3a5e'],['Ice blue','#cfe1ea'],['Sky','#8fbbd6'],['Denim','#48698f'],['Navy','#26395a'],['Mint','#c4dfcb'],['Sage','#9caf90'],['Forest','#355b45']];
const FLOORS=[['oak','Light oak','#d3ab78'],['walnut','Walnut','#7b5036'],['white','White boards','#e4ddd0'],['herring','Herringbone','#c2935c'],['tile','White tile','#d9dedd'],['checker','Checker tile','#c9c9c6'],['slate','Slate tile','#6b7378'],['terra','Terracotta tile','#c4714f'],['concrete','Concrete','#b4b2ad'],['carpet','Gray carpet','#a5a6ab'],['bluec','Blue carpet','#5f7896'],['pinkc','Pink carpet','#d3a3a1']];
const DOORS=[['panel','Panelled'],['flat','Flat'],['glass','Glass panes'],['slat','Slatted'],['barn','Barn'],['none','Open doorway']];
const DCOL=[['White','#f6f4ef'],['Oak','#c99a61'],['Walnut','#6f4630'],['Black','#29292c'],['Gray','#8b9095'],['Navy','#26395a'],['Forest','#355b45'],['Tomato','#c43d2b'],['Marigold','#e6a930'],['Blush','#e5b5ad']];
const CURT=[['None',''],['White','#f7f5f0'],['Linen','#d9c7a8'],['Gray','#8f959b'],['Marigold','#e6a930'],['Terracotta','#bd6446'],['Navy','#2c4066'],['Sage','#8fa585'],['Blush','#e2aea6']];

// Rooms are [id, label, x, z, width, depth] in metres. Doors: [x, z, 'h'|'v', width, front?]. Windows: [x, z, 'h'|'v', width, small?].
const APTS={
1:{n:'1 bedroom',s:'1 bathroom',w:8.5,d:7,
 rooms:[['kitchen','Kitchen',0,0,3.6,2.8],['entry','Entry',3.6,0,2,2.8],['bath','Bathroom',5.6,0,2.9,2.8],['living','Living room',0,2.8,4.8,4.2],['bed1','Bedroom',4.8,2.8,3.7,4.2]],
 open:['kitchen|living','entry|living'],
 doors:[[4.6,0,'h',.95,1],[5.6,1.5,'v',.8],[4.8,3.6,'v',.85]],
 wins:[[1.7,0,'h',1.3,1],[0,4.9,'v',2],[2.4,7,'h',2.2],[8.5,4.9,'v',1.6],[6.6,7,'h',1.6],[8.5,1.4,'v',.7,1]],
 fix:[['fridge',.42,.4,0],['sink',1.25,.38,0],['stove',2.07,.38,0],['counter',2.68,.38,0],['toilet',6.6,.42,0],['tubb',8.03,1.75,-90]]},
2:{n:'2 bedrooms',s:'2 bathrooms',w:11.2,d:7.6,
 rooms:[['kitchen','Kitchen',0,0,3.6,3],['entry','Entry',3.6,0,1.6,3],['bath','Bathroom',5.2,0,2.2,2.6],['living','Living room',0,3,5.2,4.6],['hall','Hall',5.2,2.6,2.2,2.6],['bath2','Second bathroom',5.2,5.2,2.2,2.4],['bed1','Main bedroom',7.4,0,3.8,4],['bed2','Bedroom 2',7.4,4,3.8,3.6]],
 open:['kitchen|living','entry|living','hall|living'],
 doors:[[4.4,0,'h',.95,1],[6.8,2.6,'h',.8],[7.4,3.3,'v',.85],[7.4,4.6,'v',.8],[5.8,5.2,'h',.8]],
 wins:[[1.7,0,'h',1.3,1],[0,5.3,'v',2.2],[2.6,7.6,'h',2.4],[11.2,2,'v',1.7],[9.3,0,'h',1.5],[11.2,5.8,'v',1.6],[9.3,7.6,'h',1.5],[6.3,0,'h',.7,1],[6.3,7.6,'h',.7,1]],
 fix:[['fridge',.42,.4,0],['sink',1.25,.38,0],['stove',2.07,.38,0],['counter',2.68,.38,0],['toilet',5.63,1.9,90],['shower',5.71,.51,0],['toilet',6.95,5.95,-90],['tubb',6.3,7.13,180]]},
3:{n:'3 bedrooms',s:'2 bathrooms and a study',w:14.8,d:7.8,
 rooms:[['kitchen','Kitchen',0,0,4,3.2],['entry','Entry',4,0,1.8,3.2],['bath','Bathroom',5.8,0,1.9,3.2],['bed3','Bedroom 3',7.7,0,3.1,3.2],['bed1','Main bedroom',10.8,0,4,4.5],['living','Living room',0,3.2,5.8,4.6],['hall','Hall',5.8,3.2,5,1.3],['bed2','Bedroom 2',5.8,4.5,3.4,3.3],['study','Study',9.2,4.5,2.6,3.3],['bath2','Main bathroom',11.8,4.5,3,3.3]],
 open:['kitchen|living','entry|living','hall|living'],
 doors:[[4.9,0,'h',.95,1],[6.8,3.2,'h',.8],[8.4,3.2,'h',.85],[10.8,3.85,'v',.85],[8.5,4.5,'h',.85],[10,4.5,'h',.85],[12.5,4.5,'h',.8]],
 wins:[[1.9,0,'h',1.4,1],[0,5.5,'v',2.2],[2.9,7.8,'h',2.6],[6.75,0,'h',.7,1],[9.25,0,'h',1.5],[12.8,0,'h',1.6],[14.8,2.3,'v',1.7],[7.5,7.8,'h',1.6],[10.5,7.8,'h',1.3],[14.8,6.2,'v',.8,1]],
 fix:[['fridge',.42,.4,0],['sink',1.25,.38,0],['stove',2.07,.38,0],['counter',2.68,.38,0],['counter',3.29,.38,0],['toilet',6.23,1.9,90],['shower',6.31,.51,0],['toilet',14.38,5.4,-90],['tubb',13.2,7.33,180]]}
};
// Sample home shown on the start screen
const DEMO={apt:'1',title:'Sample home',rooms:{living:{wall:'#8fbbd6',floor:'oak'},kitchen:{wall:'#f5dd8f',floor:'checker'},entry:{wall:'#f5f2ec',floor:'oak'},bath:{wall:'#c4dfcb',floor:'tile'},bed1:{wall:'#d38c93',floor:'herring'}},walls:{},doors:{0:{s:'panel',c:'#c43d2b'}},curt:'#f7f5f0',
 items:[...APTS[1].fix,['stoense',2.35,5.2,90],['kivik',.62,5.1,90],['80352951',1.95,5.1,90],['besta',4.5,5.35,-90],['tv',4.5,5.35,-90],['poang',2.9,6.45,205],['vidja',.35,3.55,0],['fiddle',.45,6.55,0],
 ['docksta',2.35,2.5,0],['stefan',1.6,2.5,90],['stefan',3.1,2.5,-90],['hemnesv',7.35,.34,0],['malm',7.35,4.95,-90],['tarvan',8.2,3.75,-90],['tarvan',8.2,6.15,-90],['80441759',6.2,6.6,180],['70623076',6.3,5,90],['aktersp',5.15,6.6,0],['raskog',8.1,.4,0]]};
