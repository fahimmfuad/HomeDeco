// Real IKEA US products. Sizes in inches: w wide, d deep, h high. "e" names sizes IKEA's list did not give (estimated for the model, hidden in the game).
// t = 3D model in models.js, c = colours, u = path on ikea.com/us/en/p/
const CATS=[['sofa','Sofas and chairs'],['bed','Beds'],['store','Storage'],['table','Tables and desks'],['light','Lamps'],['rug','Rugs'],['decor','Plants and mirrors'],['kitchen','Kitchen'],['bath','Bathroom'],['basic','Basics (not IKEA)']];
const ITEMS=[
['glostad','sofa','GLOSTAD','Sofa, dark gray',199,70.1,30.75,26.75,'sofa',['#55585c','#3a3c40'],'glostad-sofa-knisa-dark-gray-40595942','h'],
['klippan','sofa','KLIPPAN','Loveseat, gray',349,70.9,34.6,26,'sofa',['#8b8f93','#b9bcc0'],'klippan-loveseat-vissle-gray-s09010617'],
['saltsjo','sofa','SALTSJÖBADEN','3-seat sofa, red-brown',549,80.75,34.6,35.4,'sofa',['#8c4232','#4a2c22'],'saltsjoebaden-3-seat-sofa-tonerud-red-brown-s49627533'],
['kivik','sofa','KIVIK','Sofa, beige/gray',799,89.75,37.4,32.6,'sofa',['#cbc1b2','#6e655b'],'kivik-sofa-tibbleby-beige-gray-s39440593'],
['kivikl','sofa','KIVIK','Sofa with chaise, beige/gray',1199,110.25,64.1,32.6,'chaise',['#cbc1b2','#6e655b'],'kivik-sofa-with-chaise-tibbleby-beige-gray-s79440586'],
['poang','sofa','POÄNG','Armchair, birch/light gray',249,26.75,32.25,39.4,'poang',['#c9cbcc','#dcb988'],'poaeng-armchair-birch-veneer-gunnared-light-gray-s49642152'],
['strandmon','sofa','STRANDMON','Wing chair, dark beige',349,32.25,37.75,39.75,'wing',['#a8926f','#4a3527'],'strandmon-wing-chair-tibbleby-dark-beige-90646595'],
['dyvlinge','sofa','DYVLINGE','Swivel chair, green',199,24.75,29.5,26.75,'tub',['#4c7a52','#c8c8c8'],'dyvlinge-swivel-chair-kelinge-green-30570838'],
['stefan','sofa','STEFAN','Chair, brown-black',35,16.5,19.25,35.4,'chair',['#33261f','#33261f'],'stefan-chair-brown-black-00211088'],
['lisaboc','sofa','LISABO','Chair, black',80,18.1,20.1,31.5,'chair',['#26262a','#26262a'],'lisabo-chair-black-60446786'],

['malm','bed','MALM','Queen bed frame, white',299,66.1,83.1,39.4,'bed',['#f4f3ef','#dfe6ea','#7f9bb0'],'malm-bed-frame-white-luroey-s29009482'],
['slattum','bed','SLATTUM','Queen upholstered bed, dark gray',149,61.4,81.9,33.5,'bed',['#5b5e63','#f3efe8','#e8a33d'],'slattum-upholstered-bed-frame-vissle-dark-gray-70571256'],
['neiden','bed','NEIDEN','Full bed frame, pine',69,54.75,76.75,25.6,'bed',['#dcb27a','#f5f1ea','#c65a45'],'neiden-bed-frame-pine-80395248'],
['hemnesday','bed','HEMNES','Twin daybed with 3 drawers, white',449,78.4,41.4,32.6,'daybed',['#f4f3ef','#e8dfe8','#a85d86'],'hemnes-daybed-frame-with-3-drawers-white-30349329'],

['billy','store','BILLY','Bookcase, white',65,31.5,11,79.5,'shelf',['#f4f3ef'],'billy-bookcase-white-20522046','',{r:6,n:1}],
['billys','store','BILLY','Narrow bookcase, white',59,15.75,11,79.5,'shelf',['#f4f3ef'],'billy-bookcase-white-50522040','',{r:6,n:1}],
['kallax4','store','KALLAX','Shelf unit 2x4, white',79.99,30.1,15.4,57.6,'shelf',['#f4f3ef'],'kallax-shelf-unit-white-20631663','d',{r:4,n:2}],
['kallax2','store','KALLAX','Shelf unit 2x2, white',49.99,30.1,15.4,30.1,'shelf',['#f4f3ef'],'kallax-shelf-unit-white-20631639','d',{r:2,n:2}],
['storklinta','store','STORKLINTA','6-drawer dresser, white',199.99,55.1,18.9,29.5,'drawers',['#f4f3ef'],'storklinta-6-drawer-dresser-white-anchor-unlock-function-60561248','',{r:3,n:2}],
['alex','store','ALEX','Drawer unit, white',95,14.1,22.9,27.5,'drawers',['#f4f3ef'],'alex-drawer-unit-white-00473546','d',{r:5,n:1}],
['tarvan','store','TARVA','Nightstand, pine',79.99,18.9,15.4,24.4,'night',['#dcb27a'],'tarva-nightstand-pine-50219609'],
['brimnesn','store','BRIMNES','Nightstand, black',79.99,15.4,16.1,20.9,'night',['#2c2b2d'],'brimnes-nightstand-black-80340454'],
['lillberget','store','LILLBERGET','Nightstand, white',39.99,15.75,16.5,19.25,'night',['#f4f3ef'],'lillberget-nightstand-white-10567568'],
['brimnesw','store','BRIMNES','Wardrobe, 3 doors, white',249.99,46,19.75,74.75,'wardrobe',['#f4f3ef'],'brimnes-wardrobe-with-3-doors-white-90574800','',{n:3}],
['ankarudden','store','ANKARUDDEN','Sliding wardrobe, oak effect',279.99,38.75,23.6,74.75,'wardrobe',['#c99e68'],'ankarudden-wardrobe-with-sliding-doors-oak-effect-00627153','',{n:2}],
['fagel','store','FÅGELFJÄLLET','Wardrobe, dark gray-blue',279.99,32.25,23.6,76.4,'wardrobe',['#44566a'],'fagelfjaellet-wardrobe-with-2-doors-dark-gray-blue-00628242','',{n:2}],
['pax','store','PAX / BERGSBO','Wardrobe, white',725,59,23.6,79.25,'wardrobe',['#f7f6f3'],'pax-bergsbo-wardrobe-combination-white-white-s39559054','',{n:3}],
['besta','store','BESTÅ','TV bench, walnut effect',225,70.9,16.5,15,'bench',['#7a5238','#2c2624'],'besta-tv-bench-with-doors-black-brown-lappviken-brown-walnut-effect-s49612174'],
['stocktv','store','STOCKHOLM 2025','TV unit, oak veneer',499.99,70.4,16.5,22.1,'bench',['#d1a872','#b98d57'],'stockholm-2025-tv-unit-with-sliding-doors-oak-veneer-90586638'],
['lacktv','store','LACK','TV unit, white',54.99,47.25,13.75,14.1,'bench',['#f4f3ef','#f4f3ef'],'lack-tv-unit-white-80566061'],

['lackc','table','LACK','Coffee table, black-brown',29.99,35.4,21.6,17.75,'table',['#362a24'],'lack-coffee-table-black-brown-40104294','h',{leg:.05,shelf:1}],
['holmerud','table','HOLMERUD','Coffee table, oak effect',89.99,35.4,21.6,17,'table',['#c99e68'],'holmerud-coffee-table-oak-effect-90540706','h',{leg:.05,shelf:1}],
['borgeby','table','BORGEBY','Round coffee table, birch',199.99,27.5,27.5,16.5,'round',['#dfbf90'],'borgeby-coffee-table-birch-veneer-70389356','h'],
['gladom','table','GLADOM','Tray table, black',19.99,17.5,17.5,20.6,'round',['#2a2a2c'],'gladom-tray-table-black-50411990','d'],
['lisabo','table','LISABO','Dining table, ash veneer',299.99,55.1,30.75,29.1,'table',['#dcc09a'],'lisabo-table-ash-veneer-70294339','h',{leg:.05}],
['skogsta','table','SKOGSTA','Dining table, acacia/black',499.99,63,31.9,29.1,'table',['#8a5a37','#232326'],'skogsta-table-acacia-black-00452643','',{leg:.06}],
['docksta','table','DOCKSTA','Round dining table, white',279.99,40.5,40.5,29.5,'tulip',['#f7f7f5'],'docksta-table-white-white-s19324995','h'],
['micke','table','MICKE','Desk, white',109.99,41.4,19.6,29.5,'desk',['#f4f3ef','#d8d8d8'],'micke-desk-white-80213074','h'],
['lagkapten','table','LAGKAPTEN / ALEX','Desk, white',239.99,55.1,23.6,28.75,'desk',['#f4f3ef','#e9e8e4'],'lagkapten-alex-desk-white-s99431982','h',{two:1}],
['brytning','table','BRYTNING','Desk, green',129.99,43.25,20.9,29.5,'desk',['#5e8466','#5e8466'],'brytning-desk-green-50609750'],

['vidja','light','VIDJA','Floor lamp, white',69.99,14,14,54,'column',['#fff4dc','#ffffff'],'vidja-floor-lamp-white-10309206','wd'],
['aktersp','light','AKTERSPRING','Floor lamp, opal glass/brass',99.99,12,12,64,'globe',['#fff2d6','#c39a4e'],'akterspring-floor-lamp-opal-glass-brass-plated-00618808','wd'],
['stocklamp','light','STOCKHOLM 2025','Floor lamp, white/brass',169.99,18,18,63,'lamp',['#fff2dc','#c39a4e'],'stockholm-2025-floor-lamp-white-textile-brass-plated-00585921','wd'],
['barlast','light','BARLAST','Floor lamp, black/white',9.99,11,11,59,'lamp',['#fbf7ee','#232326'],'barlast-floor-lamp-black-white-70437814','wd'],
['pslamp','light','IKEA PS 2026','Floor uplighter, dark red',59.99,12,12,72,'uplight',['#7d1f22','#7d1f22'],'ikea-ps-2026-floor-uplighter-dark-red-60608509','wd'],

['stoense','rug','STOENSE',"Rug, off-white, 7'10\" x 10'",249.99,120,94,.6,'rug',['#ece6da','#e2dacb'],'stoense-rug-low-pile-off-white-20635449','wdh',{p:'plain'}],
['lohals','rug','LOHALS',"Rug, natural, 5'3\" x 7'7\"",129.99,91,63,.5,'rug',['#c9a978','#b28f5d'],'lohals-rug-flatwoven-natural-50277393','wdh',{p:'weave'}],
['morum','rug','MORUM',"Rug, orange, 5'3\" x 7'7\"",99.99,91,63,.4,'rug',['#d9682f','#c65722'],'morum-rug-flatwoven-in-outdoor-orange-20623125','wdh',{p:'weave'}],
['stockrug','rug','STOCKHOLM 2025',"Rug, green birch, 5'7\" x 7'10\"",399.99,94,67,.5,'rug',['#3f7250','#f1eee4','#23271f'],'stockholm-2025-rug-flatwoven-green-white-black-handwoven-30593769','wdh',{p:'birch'}],
['stripe','rug','STOCKHOLM',"Rug, black/off-white stripe, 5'7\" x 7'10\"",399.99,94,67,.5,'rug',['#f0ebe0','#232224'],'stockholm-rug-flatwoven-handmade-stripe-black-off-white-80104862','wdh',{p:'stripe'}],
['landbana','rug','LANDBANA',"Rug, dark blue, 7'10\" x 9'10\"",349.99,118,94,.5,'rug',['#2c3f66','#364c79'],'landbana-rug-flatwoven-dark-blue-30575614','wdh',{p:'weave'}],
['jarnvag','rug','JÄRNVÄG',"Rug, pink/beige, 5'3\" x 7'7\"",129.99,91,63,.5,'rug',['#dba39a','#efdcc6','#b9746c'],'jaernvaeg-rug-low-pile-ornament-pattern-pink-beige-20595698','wdh',{p:'ornament'}],

['fiddle','decor','FEJKA','Fiddle-leaf fig, artificial',99.99,24,24,57,'plant',['#3f7d3c','#d8d2c6'],'fejka-artificial-potted-plant-indoor-outdoor-fiddle-leaf-fig-80568890','wd',{k:'fig'}],
['paradise','decor','FEJKA','Bird of paradise, artificial',89.99,30,30,70.75,'plant',['#4b8a45','#3b3b3e'],'fejka-artificial-potted-plant-indoor-outdoor-bird-of-paradise-70610601','wd',{k:'blade'}],
['hovet','decor','HOVET','Mirror, aluminum',169.99,30.75,8,77.1,'mirror',['#c3c6c9'],'hovet-mirror-aluminum-40507196','d'],
['lindbyn','decor','LINDBYN','Mirror, black',109.99,23.6,8,66.9,'mirror',['#232326'],'lindbyn-mirror-black-40597234','d'],
['ikornnes','decor','IKORNNES','Floor mirror, ash',199.99,20.5,16,65.75,'mirror',['#c79f6c'],'ikornnes-floor-mirror-ash-90524042','d'],

['raskog','kitchen','RÅSKOG','Utility cart, red-brown',39.99,17.75,13.75,30.4,'cart',['#7c2b25'],'raskog-utility-cart-red-brown-90637204'],
['forhoja','kitchen','FÖRHÖJA','Kitchen cart, birch',179.99,39.4,16.9,35.4,'island',['#dcbb8a','#dcbb8a'],'foerhoeja-kitchen-cart-birch-80035920','h'],
['vadholma','kitchen','VADHOLMA','Kitchen island, black/oak',699,49.6,31.1,35.4,'island',['#28282b','#c79a62'],'vadholma-kitchen-island-black-oak-20359154'],
['tornviken','kitchen','TORNVIKEN','Kitchen island, off-white/oak',449.99,49.6,30.4,35.4,'island',['#efebdf','#c79a62'],'tornviken-kitchen-island-off-white-oak-40391657','h'],

['hemnesv','bath','HEMNES / RUTSJÖN','Vanity with sink and faucet, white',519,25.25,21.9,37,'vanity',['#f4f3ef'],'hemnes-rutsjoen-bathroom-vanity-with-sink-faucet-white-s69578621'],
['hemnesh','bath','HEMNES','High cabinet with mirror door, white',339,19.25,12.25,78.75,'cabinet',['#f4f3ef'],'hemnes-high-cabinet-with-mirror-door-white-70217685'],
['vesken','bath','VESKEN','Rolling cart, white',17.99,21.25,7.1,28,'cart',['#f5f5f4'],'vesken-cart-white-00471222'],

['tv','basic','TV','55 inch screen',0,48.5,9,30,'tv',['#17181b']],
['fridge','basic','Fridge','Freestanding',0,24,26,70,'fridge',['#e3e6e8']],
['stove','basic','Stove','Four burners',0,24,25,36,'stove',['#e9ebec']],
['sink','basic','Counter with sink','Base cabinet',0,40,25,36,'counter',['#f1efe9','#cfc6b8'],'','',{sink:1}],
['counter','basic','Counter','Base cabinet',0,24,25,36,'counter',['#f1efe9','#cfc6b8']],
['toilet','basic','Toilet','Standard',0,15,27,30,'toilet',['#fafafa']],
['tubb','basic','Bathtub','Standard',0,62,30,22,'bath',['#fafafa']],
['shower','basic','Shower','Glass corner cabin',0,34,34,80,'shower',['#fafafa']],
].map(([id,cat,n,s,p,w,d,h,t,c,u,e='',o={}])=>({id,cat,n,s,p,w:w*.0254,d:d*.0254,h:h*.0254,t,c,u,e,o,inch:[w,d,h]}));
const BY=Object.fromEntries(ITEMS.map(i=>[i.id,i]));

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
 items:[...APTS[1].fix,['stoense',2.35,5.2,90],['kivik',.62,5.1,90],['holmerud',1.95,5.1,90],['besta',4.5,5.35,-90],['tv',4.5,5.35,-90],['poang',2.9,6.45,205],['vidja',.35,3.55,0],['fiddle',.45,6.55,0],
 ['docksta',2.35,2.5,0],['stefan',1.6,2.5,90],['stefan',3.1,2.5,-90],['hemnesv',7.35,.34,0],['malm',7.35,4.95,-90],['tarvan',8.2,3.75,-90],['tarvan',8.2,6.15,-90],['ankarudden',6.2,6.6,180],['stockrug',6.4,5,90],['aktersp',5.15,6.6,0],['raskog',8.1,.4,0]]};
