// IKEA Malaysia products, one per line, grouped under "# id|Category name":
// NAME|description|price in RM|width x depth x height in cm|3D model|colours|address on ikea.com/my/en/p/|model options
// A line that starts with "+" is another colour of the product above it: +colour|price in RM|colours|address
// "~" marks a size that IKEA's list did not give. It is estimated for the 3D model and is not shown in the game.
const IKEA=`
# sofa|Sofas
GLOSTAD|2-seat sofa, dark grey|349|121x78x~72|sofa|dg|glostad-2-seat-sofa-knisa-dark-grey-10489009
GLOSTAD|3-seat sofa, dark grey|449|178x78x~72|sofa|dg|glostad-3-seat-sofa-knisa-dark-grey-40595937
GLOSTAD|3-seat sofa with chaise, dark grey|599|171x146x68|chaise|dg|glostad-3-seat-sofa-with-chaise-longue-knisa-dark-grey-s49578599
HEMLINGBY|2-seat sofa, dark grey|595|145x72x72|sofa|dg|hemlingby-2-seat-sofa-knisa-dark-grey-70434368
SALTMYRAN|3-seat sofa, grey-beige|795|187x79x77|sofa|#b5a999|saltmyran-3-seat-sofa-oereryd-grey-beige-90618516
GULLVALLA|3-seat sofa, dark grey-beige|895|182x83x78|sofa|#857a6d|gullvalla-3-seat-sofa-silkeryd-dark-grey-beige-90618502
KLIPPAN|2-seat sofa, Vissle grey|895|180x88x66|sofa|g|klippan-2-seat-sofa-vissle-grey-s49010615
+Vissle green|895|#5d7a5a|klippan-2-seat-sofa-vissle-green-s59561664
+Grimsmåla black/beige|995|#6a6259|klippan-2-seat-sofa-grimsmala-black-beige-s69625203
SALTSJÖBADEN|3-seat sofa, Fridtuna light beige|1595|205x88x90|sofa|be|saltsjoebaden-3-seat-sofa-fridtuna-light-beige-s09599933
+Blekinge white|1215|ow|saltsjoebaden-3-seat-sofa-blekinge-white-s19622570
+Tonerud grey|1495|g|saltsjoebaden-3-seat-sofa-tonerud-grey-s39579194
+Tonerud red-brown|1495|rb|saltsjoebaden-3-seat-sofa-tonerud-red-brown-s49579198
+Vittangi light beige/white|1595|#dfd6c5|saltsjoebaden-3-seat-sofa-vittangi-light-beige-white-s29621424
MANNARP|3-seat sofa, black-blue|1295|198x95x97|sofa|#2f3947|mannarp-3-seat-sofa-saxemara-black-blue-s89619197
MANNARP|3-seat sofa with chaise, black-blue|1675|229x160x96|chaise|#2f3947|mannarp-3-seat-sofa-with-chaise-longue-saxemara-black-blue-s19598674
EKTORP|3-seat sofa, Hakebo dark grey|1395|218x88x88|sofa|dg|ektorp-3-seat-sofa-hakebo-dark-grey-s19508999
+Hakebo grey-green|1395|gg|ektorp-3-seat-sofa-hakebo-grey-green-s39509002
+Kilanda dark blue|1495|#34496b|ektorp-3-seat-sofa-kilanda-dark-blue-s09509008
+Kilanda light beige|1495|#ddd2bf|ektorp-3-seat-sofa-kilanda-light-beige-s49509011
+Karlshov beige/multicolour|1495|#c4b08f|ektorp-3-seat-sofa-karlshov-beige-multicolour-s69509005
+Mångbyn brown/multicolour|1495|#8a6a50|ektorp-3-seat-sofa-mangbyn-brown-multicolour-s99619757
KIVIK|2-seat sofa, grey-turquoise|1395|190x95x83|sofa|tq|kivik-2-seat-sofa-kelinge-grey-turquoise-s19443045
KIVIK|3-seat sofa, Tibbleby beige/grey|1495|228x95x83|sofa|bg|kivik-3-seat-sofa-tibbleby-beige-grey-s59440592
+Gunnared beige|1695|#bcab92|kivik-3-seat-sofa-gunnared-beige-s89484872
+Gunnared medium grey|1795|#85878a|kivik-3-seat-sofa-gunnared-medium-grey-s99484876
+Kelinge grey-turquoise|1695|tq|kivik-3-seat-sofa-kelinge-grey-turquoise-s19443050
+Tresund anthracite|1695|an|kivik-3-seat-sofa-tresund-anthracite-s69482831
+Tresund light beige|1695|#d9cdb8|kivik-3-seat-sofa-tresund-light-beige-s49482832
+Tallmyra blue|1895|bl|kivik-3-seat-sofa-tallmyra-blue-s59484878
KIVIK|3-seat sofa with chaise, Tibbleby beige/grey|2245|280x163x83|chaise|bg|kivik-3-seat-sofa-with-chaise-longue-tibbleby-beige-grey-s19440589
+Gunnared beige|2545|#bcab92|kivik-3-seat-sofa-with-chaise-longue-gunnared-beige-s59484883
+Gunnared medium grey|2745|#85878a|kivik-3-seat-sofa-with-chaise-longue-gunnared-medium-grey-s89484886
+Kelinge grey-turquoise|2545|tq|kivik-3-seat-sofa-with-chaise-longue-kelinge-grey-turquoise-s09443055
+Tresund anthracite|2545|an|kivik-3-seat-sofa-with-chaise-longue-tresund-anthracite-s39482842
+Tresund light beige|2845|#d9cdb8|kivik-3-seat-sofa-with-chaise-longue-tresund-light-beige-s59482841
+Tallmyra blue|2745|bl|kivik-3-seat-sofa-with-chaise-longue-tallmyra-blue-s09484890
KIVIK|4-seat sofa with chaise, beige/grey|2545|318x163x83|chaise|bg|kivik-4-seat-sofa-with-chaise-longue-tibbleby-beige-grey-s29440584
KIVIK|4-seat sofa with chaise, anthracite|2845|318x163x83|chaise|an|kivik-4-seat-sofa-with-chaise-longue-tresund-anthracite-s99494385
SÖDERHAMN|3-seat section, Viarp beige/brown|1795|186x99x83|soder|#9f9a8c|soederhamn-3-seat-section-viarp-beige-brown-s69305616|n2
+Kelinge beige|1495|#b5a899|soederhamn-3-seat-section-kelinge-beige-s29621607
+Kelinge dark blue|1495|#26415a|soederhamn-3-seat-section-kelinge-dark-blue-s99621604
+Kelinge dark yellow|1495|#cf9b28|soederhamn-3-seat-section-kelinge-dark-yellow-s59621601
+Fridtuna dark grey-blue|1695|#4b5765|soederhamn-3-seat-section-fridtuna-dark-grey-blue-s39621598
+Fridtuna light beige|1695|#cdc2ae|soederhamn-3-seat-section-fridtuna-light-beige-s79449643
+Gunnared beige|1695|#bcab92|soederhamn-3-seat-section-gunnared-beige-s39629146
STOCKHOLM 2025|2-seat sofa, Alhamn beige|2995|178x99x70|chunk|#a88350|stockholm-2025-2-seat-sofa-alhamn-beige-80586115
+Alhamn dark turquoise|2995|#1f6795|stockholm-2025-2-seat-sofa-alhamn-dark-turquoise-70586111
+Alhamn dark brown|2995|#3f2f25|stockholm-2025-2-seat-sofa-alhamn-dark-brown-70591749
+Djurmo grey/white|2995|#d6d6d0|stockholm-2025-2-seat-sofa-djurmo-grey-white-80586120
SÖDERHAMN|1-seat section, Viarp beige/brown|1100|93x99x83|soder|#9f9a8c|soederhamn-1-seat-section-viarp-beige-brown-s09305662|n1
+Kelinge beige|800|#b5a899|soederhamn-1-seat-section-kelinge-beige-s29621589
+Kelinge dark blue|800|#26415a|soederhamn-1-seat-section-kelinge-dark-blue-s69621592
+Kelinge dark yellow|800|#cf9b28|soederhamn-1-seat-section-kelinge-dark-yellow-s99621595
+Fridtuna dark grey-blue|1000|#4b5765|soederhamn-1-seat-section-fridtuna-dark-grey-blue-s89621586
+Fridtuna light beige|1000|#cdc2ae|soederhamn-1-seat-section-fridtuna-light-beige-s79449638
+Gunnared beige|1000|#bcab92|soederhamn-1-seat-section-gunnared-beige-s89629144
EKHOLMA|3-seat sofa, Kilanda light beige|1695|207x85x94|sofa|#ddd2bf|ekholma-3-seat-sofa-kilanda-light-beige-s39537420
+Kilanda brown-red|1695|rb|ekholma-3-seat-sofa-kilanda-brown-red-s79537418
+Hakebo beige|1595|#bda98a|ekholma-3-seat-sofa-hakebo-beige-s49537410
+Hakebo dark grey|1595|dg|ekholma-3-seat-sofa-hakebo-dark-grey-s39537415
LILLEHEM|3-seat sofa with chaise, beige/wood|1975|224x~146x73|chaise|be|lillehem-3-seat-modular-sofa-w-chaise-longue-vissle-beige-wood-s89570412
HYLTARP|2-seat sofa, natural|2195|182x93x91|sofa|#d8cbb4|hyltarp-2-seat-sofa-gransel-natural-s59489611
HYLTARP|3-seat sofa, Gransel grey|2395|232x93x91|sofa|g|hyltarp-3-seat-sofa-gransel-grey-s49514927
+Gransel grey-brown|2195|#8d8072|hyltarp-3-seat-sofa-gransel-grey-brown-s79489629
+Gransel natural|2395|#d8cbb4|hyltarp-3-seat-sofa-gransel-natural-s49489635
+Hallarp white|2095|ow|hyltarp-3-seat-sofa-hallarp-white-s29489641
+Kilanda pale blue|1995|#a9bfce|hyltarp-3-seat-sofa-kilanda-pale-blue-s99489647
LILLESÄTER|3-seat sofa, Gunnared bright green-yellow|2195|201x90x69|pebble|#bbae6c|lillesaeter-3-seat-sofa-gunnared-bright-green-yellow-60618495
+Axvall off-white|2495|#e3e0d6|lillesaeter-3-seat-sofa-axvall-off-white-20619072
VALNÄS|3-seat sofa, light beige|2995|246x94x90|sofa|#ddd2bf|valnaes-3-seat-sofa-knaebaeck-light-beige-s69615336
MALMKÖPING|3-seat sofa, beige/grey|3575|250x~95x100|sofa|bg|malmkoeping-3-seat-sofa-tibbleby-beige-grey-s29626308
VIMLE|5-seat corner sofa, Gunnared beige|4890|319x249x83|corner|be|vimle-corner-sofa-5-seat-gunnared-beige-s99399576
+Gunnared medium grey|4890|#85878a|vimle-corner-sofa-5-seat-gunnared-medium-grey-s39399579
STOCKHOLM 2025|3-seat sofa, beige|5995|233x103x84|sofa|#d6c8b0|stockholm-2025-3-seat-sofa-sundhamn-beige-50586094
# arm|Armchairs
GÄVLE|Easy chair, grey|129|~69x~76x~74|tub|g|gaevle-easy-chair-diseroed-grey-20588848
AGEN|Chair, rattan/bamboo|195|~58x~56x~79|agen|rat|agen-chair-rattan-bamboo-70158134
ÅRSUNDA|Armchair, light grey|229|~66x~73x~79|tub|lg|arsunda-armchair-knisa-light-grey-70535895
POÄNG|Armchair, birch/Knisa light beige|299|68x82x100|poang|be,bi|poaeng-armchair-birch-veneer-knisa-light-beige-s19240788
+birch/Knisa black|299|bk,bi|poaeng-armchair-birch-veneer-knisa-black-s49240824
+birch/Gunnared dark grey|469|dg,bi|poaeng-armchair-birch-veneer-gunnared-dark-grey-s69502056
+birch/Gunnared light green|469|#9db08f,bi|poaeng-armchair-birch-veneer-gunnared-light-green-s09501903
+birch/Kelinge dark yellow|399|#cf9b28,bi|poaeng-armchair-birch-veneer-kelinge-dark-yellow-s29617714
+birch/Vissle deep green|499|#2f5a48,bi|poaeng-armchair-birch-veneer-vissle-deep-green-s19625328
+walnut effect/Knisa black|299|bk,wal|poaeng-armchair-walnut-effect-knisa-black-s39625332
POÄNG|Rocking chair, birch/light beige|399|68x~94x~95|poang|be,bi|poaeng-rocking-chair-birch-veneer-knisa-light-beige-s19429252
POÄNG|Rocking chair, walnut effect/yellow|499|68x~94x~95|poang|yl,wal|poaeng-rocking-chair-walnut-effect-kelinge-dark-yellow-s39627128
SKÅLBODA|Armchair, orange|299|~66x~70x~76|tub|or|skalboda-armchair-orange-30561966
+black|299|bk|skalboda-armchair-black-60561960
+white|299|w|skalboda-armchair-white-00582036
IKEA PS 2026|Easy chair, birch|299|~66x~70x~72|agen|bi|ikea-ps-2026-easy-chair-birch-80621072
IKEA PS 2026|Easy chair with inflatable cushion, green|599|~80x~85x~78|tub|#58a33f|ikea-ps-2026-easy-chair-with-inflatable-seat-back-cushion-knaebaeck-bright-green-70623203
ÖNNESTAD|Armchair, white/green|399|~72x~78x~82|wing|#cfd9c4|oennestad-armchair-radbyn-white-green-s29554472
ROCKSJÖN|Armchair, light beige|490|76x78x80|tub|#ddd2bf|rocksjoen-armchair-kilanda-light-beige-s09508853
STRANDMON|Wing chair, Nordvalla dark grey|599|82x96x101|wing|dg,bb|strandmon-wing-chair-nordvalla-dark-grey-30359827
+Tibbleby yellow|599|yl,bb|strandmon-wing-chair-tibbleby-yellow-20613169
+Sulviken blue/beige|699|#7f93a8,bb|strandmon-wing-chair-sulviken-blue-beige-70613176
+Tommaboda brown-red|799|#8a4636,bb|strandmon-wing-chair-tommaboda-brown-red-30613178
+Tommaboda deep beige|799|#b59a74,bb|strandmon-wing-chair-tommaboda-deep-beige-50613177
STRANDMON|Children's armchair, grey|499|~56x~62x~71|wing|g,bb|strandmon-childrens-armchair-vissle-grey-80392546
HAVBERG|Swivel easy chair, golden-brown|649|66x99x92|tub|#9c6234|havberg-swivel-easy-chair-grann-bomstad-golden-brown-70531656
SALTSJÖBADEN|Armchair, red-brown|750|93x88x89|sofa|rb|saltsjoebaden-armchair-tonerud-red-brown-s89622736|n1
EKTORP|Armchair, grey-green|790|~104x~88x~88|sofa|gg|ektorp-armchair-hakebo-grey-green-s79552116|n1
DYVLINGE|Swivel easy chair, Kelinge beige|799|63x75x68|tub|be|dyvlinge-swivel-easy-chair-kelinge-beige-40623860
+Kelinge black|799|bk|dyvlinge-swivel-easy-chair-kelinge-black-20570829
+Kelinge green|799|#4f7355|dyvlinge-swivel-easy-chair-kelinge-green-70570836
+Kelinge orange|799|or|dyvlinge-swivel-easy-chair-kelinge-orange-80581919
LILLESÄTER|Swivel easy chair, Axvall off-white|899|70x79x71|pebblechair|#e3e0d6|lillesaeter-swivel-easy-chair-axvall-off-white-80618687
+Gunnared dark blue|799|#2f4560|lillesaeter-swivel-easy-chair-gunnared-dark-blue-90618489
OSKARSHAMN|Wing chair, beige/grey|999|82x86x99|wing|bg,bb|oskarshamn-wing-chair-tibbleby-beige-grey-00523612
OSKARSHAMN|Wing chair, black-grey|1299|82x86x99|wing|an,bb|oskarshamn-wing-chair-gunnared-black-grey-10521660
STOCKHOLM 2025|Armchair, grey/white|999|~74x~78x~78|tub|#c9c6bf|stockholm-2025-armchair-djurmo-grey-white-80594752
KIVIK|1-seat sofa-bed, beige/grey|1295|~118x~95x~83|sofa|bg|kivik-1-seat-sofa-bed-tibbleby-beige-grey-s19470232|n1
FÖRLUNDA|Pouffe with storage, beige|199|~46x~46x~42|pouf|be|foerlunda-pouffe-with-storage-vissle-beige-80572750
MÖRTFORS|Pouffe, grey|149|47x47x~40|pouf|g|moertfors-pouffe-diseroed-grey-00572768
GREJSIMOJS|Pouffe with storage, yellow|159|~40x~40x~35|pouf|yl|grejsimojs-pouffe-with-storage-yellow-90603181
# chair|Dining chairs and stools
SANDSBERG|Chair, white|45|~43x~47x~80|chair|w|sandsberg-chair-white-20605428
SANDSBERG|Chair, anthracite|75|~43x~47x~80|chair|an|sandsberg-chair-anthracite-remmarn-anthracite-50605257
VIHALS|Chair, white|60|~42x~48x~82|chair|w|vihals-chair-white-80592734
VIHALS|Chair, green/grey-green|160|~42x~48x~82|chair|gg|vihals-chair-green-tibbleby-grey-green-60592768
TEODORES|Chair, white|125|~46x~54x~80|shell|w|teodores-chair-white-70350938
BUSLÄTT|Chair, white/pine|125|~45x~50x~80|shell|w,pi|buslaett-chair-white-pine-70601140
SKÅLSTA|Chair, beige|125|~48x~52x~80|shell|be,lg|skalsta-chair-plastic-beige-tubular-metal-light-grey-beige-s19612811
SKÅLSTA|Chair, walnut veneer|195|~48x~52x~80|shell|wal,an|skalsta-chair-walnut-veneer-tubular-metal-black-grey-s49612824
GRÖTÅN|Chair, dark beige|135|~46x~52x~82|soft|#a8926f,bk|groetan-chair-tibbleby-dark-beige-90610426
PINNTORP|Chair, black stained/pine|145|~43x~50x~84|chair|bk|pinntorp-chair-black-stained-pine-80635168
NORDMANSSKÄR|Chair, black|180|~46x~54x~84|soft|bk,bk|nordmansskaer-chair-black-bomstad-black-s49618425
KRYLBO|Chair, dark red|225|~47x~57x~80|soft|#7a2a2c,bk|krylbo-chair-tibbleby-dark-red-10620580
KRYLBO|Chair, dark beige|225|~47x~57x~80|soft|#a8926f,bk|krylbo-chair-tonerud-dark-beige-80566749
ÅLHULT|Chair, black|225|~46x~54x~82|soft|bk,bb|alhult-chair-black-bomstad-black-70600800
LISABO|Chair, ash|225|~46x~51x~80|chair|ash|lisabo-chair-ash-80457236
SKOGSTA|Chair, acacia|250|~43x~49x~92|chair|aca|skogsta-chair-acacia-70544871
ROSENTORP|Chair, black|250|~46x~52x~80|chair|bk|rosentorp-chair-black-60572671
KÄTTIL|Chair, black/dark grey|255|~48x~52x~82|soft|dg,bk|kaettil-chair-black-knisa-dark-grey-20500346
NÄSINGE|Chair, dark brown/light beige|265|~46x~52x~82|soft|#ddd2bf,bb|naesinge-chair-dark-brown-stained-kilanda-light-beige-20587504
BERGMUND|Chair, oak effect/dark grey|280|~52x~59x~96|soft|dg,oak|bergmund-chair-oak-effect-gunnared-dark-grey-s99621798
BERGMUND|Chair, black/medium grey|340|~52x~59x~96|soft|g,bk|bergmund-chair-black-gunnared-medium-grey-s49384313
IKEA PS 2026|Chair, bright green|295|~48x~52x~78|soft|#58a33f,#58a33f|ikea-ps-2026-chair-bright-green-knaebaeck-bright-green-30617968
ODGER|Chair, white/beige|325|~45x~51x~81|shell|w,be|odger-chair-white-beige-40359997
ODGER|Chair, anthracite|325|~45x~51x~81|shell|an,an|odger-chair-anthracite-30457314
VOXLÖV|Chair, light bamboo|375|~46x~52x~80|chair|bam|voxloev-chair-light-bamboo-10449264
SKANSNÄS|Chair, brown beech|475|~50x~52x~78|chair|wal|skansnaes-chair-brown-beech-50563243
STOCKHOLM|Chair with armrests, birch/beige|645|~58x~54x~78|soft|be,bi|stockholm-chair-with-armrests-tinted-laquer-birch-veneer-tresund-beige-30621215
BALTSAR|Chair, white|695|~50x~52x~80|shell|w,w|baltsar-chair-white-30532144
MARIUS|Stool, black|25|~32x~32x45|stool|bk|marius-stool-black-00162380
IBBARBO|Stool, beige|39|~35x~35x~45|stool|be|ibbarbo-stool-beige-30570174
TRÄNNÖ|Stool, black/pine|65|~36x~36x~45|stool|pi,bk|traennoe-stool-black-pine-80652520
KYRRE|Stool, birch|89|~42x~42x~45|stool|bi|kyrre-stool-birch-80420040
DOMSTEN|Stool, lilac/pine|125|~38x~38x~45|stool|lil,pi|domsten-stool-lilac-pine-00560435
KONSTRUNDA|Stool, blue|199|~36x~36x~42|pouf|bl|konstrunda-stool-blue-20623719
STIG|Bar stool, white|69|~41x~46x~88|barstool|w,st|stig-bar-stool-with-backrest-counter-height-white-white-00652430
FRANKLIN|Folding bar stool, black|145|~44x~49x~95|barstool|bk,bk|franklin-bar-stool-with-backrest-foldable-counter-height-black-black-70406742
DALFRED|Bar stool, black|175|~40x~40x~68|stool|bk|dalfred-bar-stool-black-40161595
KESNACKEN|Bar stool, orange/rust|195|~40x~42x66|stool|or|kesnacken-bar-stool-counter-height-orange-kelinge-rust-20614994
NORDVIKEN|Bar stool, black|295|~40x~47x~103|barstool|bk,bk|nordviken-bar-stool-with-backrest-black-90369531
BERGMUND|Bar stool, oak effect/medium grey|305|~45x~52x~97|barstool|g,oak|bergmund-bar-stool-with-backrest-counter-height-oak-effect-gunnared-medium-grey-s59384708
ROSENTORP|Bar stool, white|345|~45x~50x~90|barstool|w,w|rosentorp-bar-stool-with-backrest-counter-height-white-20618195
JANINGE|Bar stool, white|595|~50x~46x~100|barstool|w,w|janinge-bar-stool-white-50246090
# office|Office and gaming chairs
LOBERGET / SIBBEN|Children's desk chair, white|89|~45x~48x~75|office|w|loberget-sibben-childrens-desk-chair-white-s39337713
LOBERGET / MALSKÄR|Swivel chair, white|149|~60x~60x~82|office|w,w|loberget-malskaer-swivel-chair-white-s59445467
ELDBERGET / MALSKÄR|Swivel chair, beige/white|149|~60x~60x~82|office|be,w|eldberget-malskaer-swivel-chair-beige-white-s39444398
RENBERGET|Swivel chair, black|199|~59x~65x~103|office|bk,bk,arm|renberget-swivel-chair-bomstad-black-20493548
BLECKBERGET|Swivel chair, white/orange-brown|199|~60x~60x~85|office|#d49a6a,w|bleckberget-swivel-chair-klovsta-white-orange-brown-50564332
ÖRFJÄLL|Swivel chair, white/light grey|249|~55x~55x~90|office|lg,w|oerfjaell-swivel-chair-white-vissle-light-grey-s29416013
FLINTAN|Office chair, beige|249|~66x~66x~105|office|be,bk|flintan-office-chair-beige-50492203
FLINTAN|Office chair with armrests, black|299|~69x~66x~105|office|bk,bk,arm|flintan-office-chair-with-armrests-black-s69424469
KRYLBO|Swivel chair, dark beige|299|~62x~62x~85|office|#a8926f,bk|krylbo-swivel-chair-tonerud-dark-beige-10573588
HUVUDSPELARE|Gaming chair, black|299|~64x~66x~125|office|bk,bk,arm|huvudspelare-gaming-chair-black-50522667
VIMUND|Children's desk chair, turquoise|299|~50x~50x~85|office|#3fa7a5,w|vimund-childrens-desk-chair-turquoise-20531965
MILLBERGET|Swivel chair, black|349|~70x~70x~110|office|bk,bk,arm|millberget-swivel-chair-murum-black-40489395
LÖPARBANA|Gaming chair, dark grey|499|~68x~68x~125|office|dg,bk,arm|loeparbana-gaming-chair-vissle-dark-grey-90586327
ROSENTORP|Swivel chair, white/light beige|499|~62x~62x~82|office|#ddd2bf,w|rosentorp-swivel-chair-white-kilanda-light-beige-60576551
MARKUS|Office chair, dark grey|599|~62x~60x~134|office|dg,bk,arm|markus-office-chair-vissle-dark-grey-50261151
UTKLASSNING|Gaming chair, anthracite/black|699|~70x~70x~130|office|an,bk,arm|utklassning-gaming-chair-graesnaes-anthracite-black-40629046
ALEFJÄLL|Office chair, golden-brown|799|~68x~68x~105|office|#9c6234,st,arm|alefjaell-office-chair-grann-golden-brown-20419983
HATTEFJÄLL|Office chair, medium grey/white|799|~68x~68x~105|office|g,w,arm|hattefjaell-office-chair-with-armrests-gunnared-medium-grey-white-40538961
JÄRVFJÄLLET|Office chair, black|899|~68x~68x~125|office|bk,bk,arm|jaervfjaellet-office-chair-with-armrests-glose-black-80494540
STYRSPEL|Gaming chair, dark grey/grey|899|~70x~70x~135|office|dg,g,arm|styrspel-gaming-chair-dark-grey-grey-00522033
# bed|Beds
VEVELSTAD|Single bed frame 90x200, white|299|~96x~208x~85|bed|w,ow,tq|vevelstad-bed-frame-white-20518271
SLATTUM|Single upholstered bed 90x200, dark grey|299|~96x~208x~85|bed|dg,ow,yl|slattum-upholstered-bed-frame-vissle-dark-grey-60571252
SLÄKT|Single bed frame 90x200, white|370|~96x~206x~75|bed|w,pk,lil|slaekt-bed-frame-with-slatted-bed-base-white-s59227756
NESTTUN|Single bed frame 90x200, white|399|~97x~208x~94|bed|w,ow,g|nesttun-bed-frame-white-luroey-s69158026
TARVA|Single bed frame 90x200, pine|399|~98x~209x~92|bed|pi,ow,rb|tarva-bed-frame-pine-luroey-s69198471
MINNEN|Extendable bed frame 80x200, light pink|399|~85x~206x~92|bed|pk,ow,lil|minnen-ext-bed-frame-with-slatted-bed-base-light-pink-s59418812
VIHALS|Single bed with 2 storage boxes 90x200, white|524|~97x~208x~95|bed|w,ow,gg|vihals-bed-frame-with-2-storage-boxes-white-s99634734|s1
SLÄKT|Bed with underbed and storage 90x200, white|895|~98x~206x~75|bed|w,ow,bl|slaekt-bed-frame-with-underbed-and-storage-white-s49227752|s1
VEVELSTAD|Queen bed frame 150x200, white|399|~156x~208x~85|bed|w,ow,g|vevelstad-bed-frame-white-60506394
SLATTUM|Queen upholstered bed 150x200, dark grey|499|~156x~208x~85|bed|dg,ow,yl|slattum-upholstered-bed-frame-vissle-dark-grey-80571246
TARVA|Queen bed frame 150x200, pine|599|~158x~209x~92|bed|pi,ow,rb|tarva-bed-frame-pine-luroey-s09198515
NESTTUN|Queen bed frame 150x200, white|599|~157x~208x~94|bed|w,ow,tq|nesttun-bed-frame-white-luroey-s99158020
VIHALS|Queen bed frame 150x200, white|599|~157x~208x~95|bed|w,ow,rb|vihals-bed-frame-white-luroey-s49581846
RAMNEFJÄLL|Queen upholstered bed 150x200, beige|699|~164x~216x~114|bed|be,ow,wal|ramnefjaell-upholstered-bed-frame-idekulla-beige-luroey-s79627249
MELLGRUND|Queen bed frame 150x200, off-white|699|~158x~210x~100|bed|ow,w,gg|mellgrund-bed-frame-off-white-luroey-s49613395
TAXÅSKLINT|Queen bed frame 150x200, pine|699|~158x~210x~95|bed|pi,ow,bl|taxasklint-bed-frame-pine-luroey-s79626344
VIHALS|Queen bed with 2 storage boxes 150x200, white|799|~157x~208x~95|bed|w,ow,bl|vihals-bed-frame-with-2-storage-boxes-white-luroey-s59581978|s1
STJÄRNÖ|Queen bed frame 150x200, anthracite|799|~158x~210x~100|bed|an,ow,or|stjaernoe-bed-frame-anthracite-luroey-s29563344
FÅGELFJÄLLET|Queen bed frame 150x200, off-white|799|~158x~210x~100|bed|ow,w,be|fagelfjaellet-bed-frame-off-white-luroey-s79620827
FÅGELFJÄLLET|Queen bed with 2 storage boxes 150x200, off-white|1099|~158x~210x~100|bed|ow,w,pk|fagelfjaellet-bed-frame-with-2-storage-boxes-off-white-luroey-s99620850|s1
MALM|King high bed frame 180x200, white|649|~196x~209x~100|bed|w,ow,tq|malm-bed-frame-high-white-luroey-s59009447
TÄRNKULLEN|King upholstered bed 180x200, beige|699|~190x~212x~100|bed|be,ow,rb|taernkullen-upholstered-bed-frame-vissle-beige-luroey-s49564366
HEMNES|Day-bed with 3 drawers and 2 mattresses, white|1977|~209x~89x~83|daybed|w,ow,lil|hemnes-day-bed-w-3-drawers-2-mattresses-white-agotnes-firm-s59428118
# bunk|Bunk and loft beds
TUFFING|Bunk bed frame 90x200, dark grey|499|~96x~207x~130|bunk|dg,ow,yl|tuffing-bunk-bed-frame-dark-grey-80239234
TUFFING|Loft bed frame 90x200, dark grey|569|~96x~207x~179|loft|dg,ow,bl|tuffing-loft-bed-frame-dark-grey-10299448
SVÄRTA|Bunk bed frame 90x200, silver-colour|899|~97x~208x~162|bunk|st,ow,bl|svaerta-bunk-bed-frame-silver-colour-90247974
KURA|Reversible bed 90x200, white/pine|899|~99x~209x~116|loft|pi,ow,gg|kura-reversible-bed-white-pine-40253811
VITVAL|Loft bed frame 90x200, white/light grey|999|~97x~207x~195|loft|w,lg,pk|vitval-loft-bed-frame-white-light-grey-20411232
VITVAL|Loft bed with desk top 90x200, white/light grey|1199|~97x~207x~195|loft|w,lg,gg|vitval-loft-bed-frame-with-desk-top-white-light-grey-s89303937|k1
VITVAL|Bunk bed frame 90x200, white/light grey|1299|~97x~207x~162|bunk|w,lg,tq|vitval-bunk-bed-frame-white-light-grey-60411273
MYDAL|Bunk bed frame 90x200, pine|1399|~97x~206x~157|bunk|pi,ow,rb|mydal-bunk-bed-frame-pine-00368772
MYDAL|Bunk bed frame 90x200, white|1399|~97x~206x~157|bunk|w,ow,lil|mydal-bunk-bed-frame-white-10448311
SMÅSTAD|Loft bed with desk and storage 90x200, white|1999|~105x~207x~182|loft|w,ow,yl|smastad-loft-bed-frame-w-desk-and-storage-white-30454037|k1
# ward|Wardrobes
LASTARE|Low wardrobe, white|210|60x42x101|wardrobe|w|lastare-wardrobe-combination-white-s89613317|n2
KRONÖREN|Open wardrobe, pine|259|90x49x181|open|pi|kronoeren-open-wardrobe-pine-20610806
GURSKEN|Wardrobe, light beige|299|49x55x186|wardrobe|be|gursken-wardrobe-light-beige-50503292|n1
KLEPPSTAD|Wardrobe with 2 doors, white|399|79x55x176|wardrobe|w|kleppstad-wardrobe-with-2-doors-white-10437237|n2
RAKKESTAD|Wardrobe with 2 doors, black-brown|499|79x~55x176|wardrobe|bb|rakkestad-wardrobe-with-2-doors-black-brown-30453759|n2
LASTARE|Wardrobe combination, white|540|80x62x201|wardrobe|w|lastare-wardrobe-combination-white-s69602876|n2
BRIMNES|Wardrobe with 2 doors, white|559|78x50x190|wardrobe|w|brimnes-wardrobe-with-2-doors-white-20400479|n2
KLEPPSTAD|Wardrobe with 3 doors, white|599|117x55x176|wardrobe|w|kleppstad-wardrobe-with-3-doors-white-80441759|n3
BRUKSVARA|Wardrobe with 2 doors and 2 drawers, white|659|79x57x201|wardrobe|w|bruksvara-wardrobe-with-2-doors-and-2-drawers-white-90556047|n2r2
RAKKESTAD|Wardrobe with 3 doors, black-brown|699|117x~55x176|wardrobe|bb|rakkestad-wardrobe-with-3-doors-black-brown-30453764|n3
KLEPPSTAD|Sliding-door wardrobe, white|699|117x55x176|wardrobe|w|kleppstad-wardrobe-with-sliding-doors-white-30437241|n2
RAKKESTAD|Sliding-door wardrobe, black-brown|799|117x~55x176|wardrobe|bb|rakkestad-wardrobe-with-sliding-doors-black-brown-40453768|n2
SMÅSTAD / PLATSA|Wardrobe with 3 drawers, white/pale pink|850|60x57x181|wardrobe|pk|smastad-platsa-wardrobe-white-pale-pink-with-3-drawers-s79430832|n2r3
BRIMNES|Wardrobe with 3 doors, white|859|117x50x190|wardrobe|w|brimnes-wardrobe-with-3-doors-white-10407928|n3
PAX / FORSAND|Wardrobe 100 cm, white|860|100x60x201|wardrobe|w|pax-forsand-wardrobe-white-white-s29500653|n2
PAX / BERGSBO|Wardrobe 100 cm, white|880|100x60x201|wardrobe|w|pax-bergsbo-wardrobe-white-white-s49500633|n2
HAUGA|Sliding-door wardrobe, white|999|118x55x199|wardrobe|w|hauga-wardrobe-with-sliding-doors-white-40456917|n2
MUSKEN|Wardrobe with 2 doors and 3 drawers, white|1199|124x60x201|wardrobe|w|musken-wardrobe-with-2-doors-3-drawers-white-50378684|n3r1
PAX / BERGSBO|Wardrobe combination 150 cm, white|1455|150x60x201|wardrobe|w|pax-bergsbo-wardrobe-combination-white-white-s49500690|n3
PAX / FORSAND|Wardrobe 200 cm, white|1590|200x60x201|wardrobe|w|pax-forsand-wardrobe-white-white-s49501034|n4
PAX / HASVIK|Sliding wardrobe 150 cm, oak effect|1665|150x66x201|wardrobe|wo|pax-hasvik-wardrobe-white-stained-oak-effect-white-stained-oak-effect-s29435969|n2
PAX / HASVIK|Sliding wardrobe 200 cm, oak effect|2445|200x66x236|wardrobe|wo|pax-hasvik-wardrobe-white-stained-oak-effect-white-stained-oak-effect-s09489939|n2
PAX / FORSAND|Wardrobe 250 cm, white|2800|250x60x236|wardrobe|w|pax-forsand-wardrobe-white-white-s89478022|n5
# draw|Drawers and bedside tables
KNARREVIK|Bedside table, black|39|37x28x45|night|bk|knarrevik-bedside-table-black-80576319
NESNA|Bedside table, bamboo|59|36x35x~45|night|bam|nesna-bedside-table-bamboo-20247128
LOTE|Chest of 3 drawers, white|89|55x36x62|drawers|w|lote-chest-of-3-drawers-white-30293723|r3n1
KRONÖREN|Bedside table, pine|99|39x32x55|night|pi|kronoeren-bedside-table-pine-80610808
HAUGA|Bedside table, white|149|40x36x~50|night|w|hauga-bedside-table-white-80488964
MALM|Chest of 2 drawers, white|159|40x~48x55|drawers|w|malm-chest-of-2-drawers-white-10354642|r2n1
STORKLINTA|Chest of 2 drawers, white|159|40x50x53|drawers|w|storklinta-chest-of-2-drawers-white-with-2-drawers-10561156|r2n1
GURSKEN|Chest of 3 drawers, light beige|159|69x38x67|drawers|be|gursken-chest-of-3-drawers-light-beige-60503296|r3n1
BRIMNES|Bedside table, white|169|39x41x53|night|w|brimnes-bedside-table-white-00354063
GRÅFJÄLLET|Bedside table, anthracite|179|45x36x59|night|an|grafjaellet-bedside-table-anthracite-40570220
FÅGELFJÄLLET|Bedside table, off-white|199|42x41x56|night|ow|fagelfjaellet-bedside-table-off-white-90627686
VIKHAMMER|Bedside table, black|249|40x39x~60|night|bk|vikhammer-bedside-table-black-00388973
NORDLI|Chest of 2 drawers, white|250|40x~47x54|drawers|w|nordli-chest-of-2-drawers-white-s89239828|r2n1
GULLABERG|Bedside table with drawer and shelf, white|259|53x43x69|night|w|gullaberg-bedside-table-with-1-drawer-with-shelf-white-00561741
BLÄSTÅSEN|Bedside table, white|299|50x37x76|night|w|blaestasen-bedside-table-white-70601606
NORDKISA|Bedside table, bamboo|299|40x40x~50|night|bam|nordkisa-bedside-table-bamboo-40447678
RÅDMANSÖ|Bedside table, walnut effect|399|54x38x58|night|wal|radmansoe-bedside-table-brown-walnut-effect-00593822
TONSTAD|Bedside table, oak veneer|599|40x40x59|night|oak|tonstad-bedside-table-oak-veneer-60489323
RAST|Chest of 3 drawers, pine|299|60x35x59|drawers|pi|rast-chest-of-3-drawers-pine-70610154|r3n1
LILLBERGET|Chest of 3 drawers, white|299|70x43x68|drawers|w|lillberget-chest-of-3-drawers-white-40562833|r3n1
KULLEN|Chest of 5 drawers, white|359|70x40x112|drawers|w|kullen-chest-of-5-drawers-white-90355732|r5n1
STORKLINTA|Chest of 3 drawers, white|359|70x50x75|drawers|w|storklinta-chest-of-3-drawers-white-50561116|r3n1
MALM|Chest of 4 drawers, white|399|80x~48x100|drawers|w|malm-chest-of-4-drawers-white-20354646|r4n1
+black-brown|499|bb|malm-chest-of-4-drawers-black-brown-10354623
+white stained oak veneer|699|wo|malm-chest-of-4-drawers-white-stained-oak-veneer-90354662
STORKLINTA|Chest of 4 drawers, white|399|70x50x98|drawers|w|storklinta-chest-of-4-drawers-white-90561119|r4n1
STORKLINTA|Tall chest of 5 drawers, white|399|40x50x120|drawers|w|storklinta-chest-of-5-drawers-white-30561122|r5n1
LILLBERGET|Chest of 5 drawers, white|399|70x43x108|drawers|w|lillberget-chest-of-5-drawers-white-20562834|r5n1
LASTARE|Chest of 4 drawers, white|450|80x42x100|drawers|w|lastare-chest-of-4-drawers-white-10602675|r4n1
KULLEN|Chest of 6 drawers, white|459|140x40x72|drawers|w|kullen-chest-of-6-drawers-white-50355734|r3n2
MALM|Chest of 3 drawers, black-brown|459|80x48x78|drawers|bb|malm-chest-of-3-drawers-black-brown-30354622|r3n1
LILLBERGET|Chest of 6 drawers, white|499|140x43x68|drawers|w|lillberget-chest-of-6-drawers-white-90562835|r3n2
KILBERGET|Chest of 3 drawers, white|499|86x~48x78|drawers|w|kilberget-chest-of-3-drawers-white-anchor-unlock-function-30561669|r3n1
FÅGELFJÄLLET|Chest of 4 drawers, black oak effect|599|82x51x101|drawers|bk|fagelfjaellet-chest-of-4-drawers-black-oak-effect-60614553|r4n1
MALM|Tall chest of 6 drawers, white|599|80x~48x123|drawers|w|malm-chest-of-6-drawers-white-40354645|r6n1
STORKLINTA|Tall chest of 6 drawers, white|599|70x50x120|drawers|w|storklinta-chest-of-6-drawers-white-90559282|r6n1
BRIMNES|Chest of 4 drawers, white/frosted glass|599|78x46x124|drawers|w|brimnes-chest-of-4-drawers-white-frosted-glass-30355419|r4n1
KILBERGET|Chest of 5 drawers, white|599|76x~48x102|drawers|w|kilberget-chest-of-5-drawers-white-anchor-unlock-function-90561671|r5n1
MALM|Chest of 6 drawers, white|659|160x~48x78|drawers|w|malm-chest-of-6-drawers-white-70354644|r3n2
+black-brown|759|bb|malm-chest-of-6-drawers-black-brown-90354624
STORKLINTA|Chest of 6 drawers, dark brown oak effect|759|140x50x75|drawers|bb|storklinta-chest-of-6-drawers-dark-brown-oak-effect-90561242|r3n2
ANKARUDDEN|Chest of 4 drawers, oak effect|699|80x48x107|drawers|oak|ankarudden-chest-of-4-drawers-oak-effect-50626245|r4n1
KILBERGET|Chest of 6 drawers, white|799|144x~48x78|drawers|w|kilberget-chest-of-6-drawers-white-anchor-unlock-function-50561673|r3n2
RÅDMANSÖ|Chest of 3 drawers, walnut effect|799|90x48x81|drawers|wal|radmansoe-chest-of-3-drawers-brown-walnut-effect-30593825|r3n1
FÅGELFJÄLLET|Chest of 6 drawers, off-white|799|82x51x123|drawers|ow|fagelfjaellet-chest-of-6-drawers-off-white-90614556|r6n1
HAUGA|Chest of 6 drawers, beige|899|138x46x84|drawers|be|hauga-chest-of-6-drawers-beige-90581532|r3n2
GULLABERG|Chest of 6 drawers, white|1099|89x48x122|drawers|w|gullaberg-chest-of-6-drawers-white-anchor-unlock-function-20561778|r6n1
RÅDMANSÖ|Chest of 6 drawers, walnut effect|1199|159x48x81|drawers|wal|radmansoe-chest-of-6-drawers-brown-walnut-effect-90593827|r3n2
FÅGELFJÄLLET|Chest of 8 drawers, off-white|1199|160x51x101|drawers|ow|fagelfjaellet-chest-of-8-drawers-off-white-10614560|r4n2
GULLABERG|Chest of 8 drawers, white|1499|168x48x100|drawers|w|gullaberg-chest-of-8-drawers-white-anchor-unlock-function-30590394|r4n2
# shelf|Bookcases and shelves
BAGGEBO|Shelving unit, metal/white|69|60x25x116|rack|w|baggebo-shelving-unit-metal-white-60483873|r4
BAGGEBO|Shelving unit, bright green|69|60x30x80|rack|#58a33f|baggebo-shelving-unit-bright-green-10621481|r3
LERBERG|Narrow shelf unit, white|69|35x~35x148|rack|w|lerberg-shelf-unit-white-00168527|r4
LERBERG|Shelf unit, white|79|60x~35x148|rack|w|lerberg-shelf-unit-white-60168529|r4
LERBERG|Shelf unit, dark grey|79|60x~35x148|rack|dg|lerberg-shelf-unit-dark-grey-60186401|r4
BAGGEBO|Bookcase, white|99|50x25x160|shelf|w|baggebo-bookcase-white-10483880|r5n1
KRÖNIKÖR|Open storage, red|99|60x35x91|rack|#b8322a|kroenikoer-open-storage-red-90574598|r3
LAIVA|Bookcase, black-brown|129|62x~24x165|shelf|bb|laiva-bookcase-black-brown-20178592|r5n1
GERSBY|Bookcase, white|169|60x~24x180|shelf|w|gersby-bookcase-white-60360730|r5n1
BILLY|Low bookcase, walnut effect|169|80x28x106|shelf|wal|billy-bookcase-brown-walnut-effect-10508649|r3n1
KALLAX|Shelving unit 2x2, white|179|77x~39x77|shelf|w|kallax-shelving-unit-white-70351886|r2n2
+black-brown|179|bb|kallax-shelving-unit-black-brown-50351892
+oak effect|179|wo|kallax-shelving-unit-white-stained-oak-effect-90362921
BILLY|Narrow bookcase, walnut effect|199|40x28x202|shelf|wal|billy-bookcase-brown-walnut-effect-60508642|r6n1
JONAXEL|Shelving unit, white|199|80x38x160|rack|w|jonaxel-shelving-unit-white-70431317|r5
VITTSJÖ|Narrow shelving unit, black-brown/glass|199|51x~36x175|rack|bb,gl|vittsjoe-shelving-unit-black-brown-glass-30214679|r5
FLYSTA|Shelving unit, white|219|69x~33x132|shelf|w|flysta-shelving-unit-white-10378006|r4n2
KALLAX|Shelving unit 1x4, white|229|42x~39x147|shelf|w|kallax-shelving-unit-white-40351883|r4n1
EKENABBEN|Open shelving unit, aspen/white|249|70x34x154|rack|pi,w|ekenabben-open-shelving-unit-aspen-white-60487814|r4
BILLY|Bookcase, walnut effect|269|80x28x202|shelf|wal|billy-bookcase-brown-walnut-effect-30508653|r6n1
+white|249|w|billy-bookcase-white-00522047
+black oak effect|269|bk|billy-bookcase-black-oak-effect-20477341
KALLAX|Shelving unit 2x4, white|279|77x~39x147|shelf|w|kallax-shelving-unit-white-20351884|r4n2
+black-brown|279|bb|kallax-shelving-unit-black-brown-70351891
+oak effect|279|wo|kallax-shelving-unit-white-stained-oak-effect-70362917
VITTSJÖ|Shelving unit, black-brown/glass|299|100x~36x175|rack|bb,gl|vittsjoe-shelving-unit-black-brown-glass-80213314|r5
KALLAX|Shelving unit with underframe, white|359|147x~39x94|shelf|w|kallax-shelving-unit-with-underframe-white-white-s89471676|r2n4
IVAR|Shelving unit, pine|395|89x50x179|rack|pi|ivar-shelving-unit-pine-s89581953|r5
KALLAX|Shelving unit 3x4, white|429|112x~39x147|shelf|w|kallax-shelving-unit-white-60409939|r4n3
FJÄLLBO|Low shelving unit, black|469|100x~36x95|rack|bk,wal|fjaellbo-shelving-unit-black-80339295|r3
FJÄLLBO|Shelving unit, black|469|100x~36x136|rack|bk,wal|fjaellbo-shelving-unit-black-10339294|r4
KALLAX|Shelving unit 4x4, white|479|147x~39x147|shelf|w|kallax-shelving-unit-white-60351882|r4n4
BILLY|Bookcase combination 160 cm, walnut effect|538|160x28x202|shelf|wal|billy-bookcase-combination-brown-walnut-effect-s09525720|r6n2
VITTSJÖ|Storage combination 200 cm, black-brown/glass|598|200x36x175|rack|bb,gl|vittsjoe-storage-combination-black-brown-glass-s69294533|r5
IKEA PS 2026|Shelving unit, pine|899|160x35x161|shelf|pi|ikea-ps-2026-shelving-unit-pine-10616899|r4n3
# cab|Cabinets and sideboards
BAGGEBO|Glass-door cabinet, metal/white|129|34x30x116|glass|w|baggebo-glass-door-cabinet-metal-white-10502992|r4n1
BILLY / OXBERG|Narrow low bookcase with door, white|144|40x30x106|cab|w|billy-oxberg-bookcase-with-door-white-s09528342|n1
LIXHULT|Metal cabinet, grey|150|60x35x~35|cab|g|lixhult-cabinet-metal-grey-80328678|n2
BILLY / OXBERG|Narrow bookcase with glass door, white|254|40x30x202|glass|w|billy-oxberg-bookcase-with-glass-door-white-glass-s59545358|r6n1
BILLY / OXBERG|Low bookcase with doors, white|259|80x30x106|cab|w|billy-oxberg-bookcase-with-doors-white-s49528340|n2
BAGGEBO|Sideboard, white|269|78x~35x92|cab|w|baggebo-sideboard-white-00553618|n2
BLÅLIDEN|Glass-door cabinet, white|299|35x32x151|glass|w|blaliden-glass-door-cabinet-white-40501260|r5n1
BILLY / OXBERG|Bookcase with doors, white|359|80x30x202|half|w|billy-oxberg-bookcase-with-doors-white-s99528347|r6n2
BILLY / OXBERG|Bookcase with panel/glass doors, white|419|80x30x202|half|w|billy-oxberg-bookcase-with-panel-glass-doors-white-s39528345|r6n2g1
BILLY / OXBERG|Bookcase with glass doors, white|439|80x30x202|glass|w|billy-oxberg-bookcase-white-s69528344|r6n2
BRIMNES|Cabinet with doors, glass/black|469|78x~41x95|glass|bk|brimnes-cabinet-with-doors-glass-black-40351500|r3n2
RUDSTA|Tall glass-door cabinet, anthracite|499|42x37x155|glass|an|rudsta-glass-door-cabinet-anthracite-80450131|r4n1
RUDSTA|Glass-door cabinet, anthracite|599|80x37x120|glass|an|rudsta-glass-door-cabinet-anthracite-30450138|r3n2
BRIMNES|Glass-door cabinet, white|599|80x~35x190|half|w|brimnes-glass-door-cabinet-white-30409889|r6n2g1
FABRIKÖR|Glass-door cabinet, dark yellow|599|57x~47x150|glass|yl|fabrikoer-glass-door-cabinet-dark-yellow-20601425|r4n1
IKEA PS 2026|Glass-door cabinet, light pink|599|73x36x160|glass|pk|ikea-ps-2026-glass-door-cabinet-light-pink-40616954|r4n2
VIHALS|Cabinet with sliding glass doors, white|599|95x37x90|glass|w|vihals-cabinet-with-sliding-glass-doors-white-60542877|r3n2
BILLY / OXBERG|Wide bookcase with glass doors, white|693|120x30x202|glass|w|billy-oxberg-bookcase-with-glass-doors-white-s39545359|r6n3
VIHALS|Sideboard, white|699|140x37x75|bench|w,w|vihals-sideboard-white-10491719
SKRUVBY|Sideboard, black-blue|700|120x38x90|bench|#2f3947,#2f3947|skruvby-sideboard-black-blue-50568721
BESTÅ|Cabinet with doors, brown stained oak|700|120x42x74|bench|wal,bb|besta-storage-combination-with-doors-black-brown-bjoerkoeviken-stubbarp-brown-stained-oak-veneer-s89432897
BESTÅ|Cabinet with doors and drawers, dark grey|690|120x42x74|bench|dg,dg|besta-storage-combination-w-doors-drawers-dark-grey-lappviken-stubbarp-dark-grey-s69535863
HAUGA|Sideboard, white|890|140x46x84|bench|w,w|hauga-sideboard-white-80621492
FÖRSÄLJARE|Sideboard, dark beige wood/light beige|890|140x46x78|bench|be,#a8926f|foersaeljare-sideboard-dark-beige-wood-light-beige-50597889
RÅDMANSÖ|Cabinet, walnut effect|899|118x49x103|cab|wal|radmansoe-cabinet-brown-walnut-effect-20597758|n3
BESTÅ|Tall storage combination, oak effect|980|120x42x202|cab|wo|besta-storage-combination-with-doors-white-stained-oak-effect-lappviken-stubbarp-white-stained-oak-effect-s19301772|n2
FJÄLLBO|Sideboard, black|990|111x47x95|glass|bk|fjaellbo-sideboard-black-40502797|r2n2
FÄRJKARL|Glass-door cabinet, off-white|999|87x45x161|glass|ow|faerjkarl-glass-door-cabinet-off-white-10597645|r4n2
LÅDMAKARE|Storage with sliding doors, oak effect|1090|159x35x212|half|oak|ladmakare-storage-combination-w-sliding-doors-with-2-shelves-oak-effect-s49566681|r6n2
BESTÅ|Storage with drawers, walnut effect|1130|180x42x75|bench|wal,bb|besta-storage-combination-with-drawers-black-brown-lappviken-stubbarp-brown-walnut-effect-s69612371
KLACKENÄS|Sideboard, black/brown oak|1290|120x~40x97|bench|bb,bk|klackenaes-sideboard-black-oak-veneer-brown-stained-70506751
BESTÅ|Storage with glass doors, white|1325|180x42x112|glass|w|besta-storage-combination-with-doors-white-lappviken-sindvik-white-clear-glass-s39208037|r3n3
BESTÅ|Storage combination 240 cm, black-brown|1370|240x42x76|bench|bb,bb|besta-storage-combination-black-brown-lappviken-black-brown-s79623270
MILSBO|Glass-door cabinet, white|1490|73x~42x175|glass|w|milsbo-glass-door-cabinet-white-10396425|r4n1
HAVSTA|Glass-door cabinet, white|1490|121x35x123|glass|w|havsta-glass-door-cabinet-white-80529257|r3n2
TONSTAD|Sideboard, off-white|1490|120x47x91|bench|ow,ow|tonstad-sideboard-off-white-60488875
HEMNES|Glass-door cabinet with 3 drawers, white/light brown|1690|90x~37x198|half|w|hemnes-glass-door-cabinet-with-3-drawers-white-stain-light-brown-70413506|r6n2g1
LOMMARP|Cabinet with glass doors, blue-green|2190|86x~42x199|half|#2d4d50|lommarp-cabinet-with-glass-doors-dark-blue-green-90415161|r6n2g1
STOCKHOLM 2025|Sideboard, oak veneer|2990|161x42x83|bench|oak,oak|stockholm-2025-sideboard-oak-veneer-20586632
# tvb|TV benches
LACK|TV bench 90 cm, white|69|90x36x45|bench|w,w|lack-tv-bench-white-10625525
LACK|TV bench 120 cm, black-brown|199|120x35x36|bench|bb,bb|lack-tv-bench-black-brown-80498939
LACK|TV bench 160 cm, white|249|160x35x36|bench|w,w|lack-tv-bench-white-10498928
KALLAX|TV bench, oak effect|299|147x~39x60|shelf|wo|kallax-tv-bench-white-stained-oak-effect-00562095|r1n4
BESTÅ|TV bench 120 cm, oak effect|345|120x40x48|bench|wo,wo|besta-tv-bench-white-stained-oak-effect-s19219409
BRIMNES|TV bench 120 cm, white|349|120x41x53|bench|w,w|brimnes-tv-bench-white-90337700
BESTÅ|TV bench 180 cm, white|355|180x40x38|bench|w,w|besta-tv-bench-white-90294526
BRIMNES|TV bench 180 cm, black|429|180x41x53|bench|bk,bk|brimnes-tv-bench-black-90409891
BESTÅ|TV bench with doors 120 cm, walnut effect|465|120x42x48|bench|wal,bb|besta-tv-bench-with-doors-black-brown-lappviken-stubbarp-brown-walnut-effect-s79612101
BYÅS|TV bench, high-gloss white|499|160x42x45|bench|w,w|byas-tv-bench-high-gloss-white-00352573
BESTÅ|TV bench with drawers, white|575|120x42x48|bench|w,w|besta-tv-bench-with-drawers-white-lappviken-stubbarp-white-s59184894
HAUGA|TV bench, beige|790|206x46x54|bench|be,be|hauga-tv-bench-beige-70593381
FJÄLLBO|TV bench, black|799|198x45x54|bench|bk,bk|fjaellbo-tv-bench-black-20579033
BESTÅ|TV bench with doors 240 cm, black-brown|835|240x42x38|bench|bb,bb|besta-tv-bench-with-doors-black-brown-lappviken-black-brown-s99603582
BESTÅ|TV bench with doors 180 cm, oak veneer|850|180x42x38|bench|oak,bb|besta-tv-bench-with-doors-black-brown-bjoerkoeviken-oak-veneer-s99622905
RÅDMANSÖ|TV bench, walnut effect|890|176x48x66|bench|wal,wal|radmansoe-tv-bench-brown-walnut-effect-20597819
BESTÅ BURS|TV bench, high-gloss white|999|180x41x49|bench|w,w|besta-burs-tv-bench-high-gloss-white-60353536
FRYKSÅS|TV bench, rattan|1390|157x41x49|bench|rat,rat|fryksas-tv-bench-rattan-40574100
EKET|Media storage 210 cm, walnut effect|1425|210x35x35|bench|wal,wal|eket-media-storage-combination-brown-walnut-effect-s49580984
BESTÅ|TV bench with doors 240 cm, oak veneer|1475|240x42x40|bench|oak,bb|besta-tv-bench-with-doors-black-brown-bjoerkoeviken-oak-veneer-s19623292
STOCKHOLM 2025|TV bench with sliding doors, oak veneer|1790|179x42x56|bench|oak,oak|stockholm-2025-tv-bench-with-sliding-doors-oak-veneer-00586510
# coffee|Coffee and side tables
LACK|Small side table, white|29|35x35x~45|table|w|lack-side-table-white-10514792
LACK|Side table, white|49|55x55x~45|table|w|lack-side-table-white-10449909
LACK|Side table, oak effect|59|55x55x~45|table|wo|lack-side-table-white-stained-oak-effect-70431534
GLADOM|Tray table, black|59|45x45x53|round|bk|gladom-tray-table-black-00411997
LACK|Coffee table, black-brown|99|90x55x~45|table|bb|lack-coffee-table-black-brown-20352987|s1
OLSERÖD|Side table, anthracite/dark grey|99|53x~53x50|round|an|olseroed-side-table-anthracite-dark-grey-20530918
GRIMSARBO|Side table, pine plywood/black|99|~42x~42x~48|round|pi|grimsarbo-side-table-pine-plywood-black-70606166
LACK|Large coffee table, black-brown|169|118x78x~45|table|bb|lack-coffee-table-black-brown-80352951|s1
VITTSJÖ|Round coffee table, light beige/glass|199|75x75x~45|round|be|vittsjoe-coffee-table-light-beige-glass-50604347
HOL|Side table, acacia|199|50x50x~50|block|aca|hol-side-table-acacia-90353021
HOLMERUD|Side table, oak effect|199|80x31x~55|table|oak|holmerud-side-table-oak-effect-00541423|s1
UGGLERUM|Side table, brown|199|46x46x40|round|wal|ugglerum-side-table-brown-20627982
MOXBODA|Folding coffee table, bamboo|299|70x70x~45|round|bam|moxboda-coffee-table-foldable-bamboo-90543088
HOL|Storage table, acacia|299|98x50x~50|block|aca|hol-storage-table-acacia-70353022
ÄMMARYD|Coffee table, white|299|98x59x~45|table|w|aemmaryd-coffee-table-white-10609120|s1
SONHULT|Nest of tables, grey/walnut effect|299|~70x~60x~45|round|wal|sonhult-nest-of-tables-set-of-2-grey-walnut-effect-50584293
VITTSJÖ|Nest of tables, black-brown/glass|299|90x50x~50|table|bb|vittsjoe-nest-of-tables-set-of-2-black-brown-glass-60215333
BORGEBY|Round coffee table, birch veneer|399|70x70x~42|round|bi|borgeby-coffee-table-birch-veneer-70449402
ÖRTRÄSK|Coffee table, black ash veneer|399|75x48x~42|table|bk|oertraesk-coffee-table-black-ash-veneer-50635848
STOCKHOLM 2025|Side table, pine veneer black|399|40x40x~50|round|bk|stockholm-2025-side-table-pine-veneer-black-10586562
UGGLERUM|Coffee table, walnut veneer|499|130x65x~42|table|wal|ugglerum-coffee-table-walnut-veneer-80627979|s1
TORSJÖ|Round coffee table, gold effect/glass|499|88x88x~42|round|#c9a65a|torsjoe-coffee-table-gold-effect-glass-10590408
KRAGSTA|Round coffee table, black|599|90x90x~48|round|bk|kragsta-coffee-table-black-50353056
ÖSTAVALL|Adjustable coffee table, black|599|90x90x~50|table|bk|oestavall-adjustable-coffee-table-black-20534153
TRANERED|Coffee table, dark brown|699|90x90x~38|block|bb|tranered-coffee-table-dark-brown-30608997
ÖRTRÄSK|Coffee table, brown ash veneer|699|110x68x~42|table|wal|oertraesk-coffee-table-brown-ash-veneer-90635846
FRÖTORP|Round coffee table, white glass|699|88x88x~40|round|w|froetorp-coffee-table-white-chrome-plated-white-glass-90622090
STOCKHOLM 2025|Coffee table, oak veneer/glass|999|~110x~70x~40|table|oak|stockholm-2025-coffee-table-oak-veneer-glass-00586553
IDANÄS|Coffee table, white|1299|107x55x~47|table|w|idanaes-coffee-table-white-00487874|s1
STOCKHOLM|Coffee table, walnut veneer|1499|180x59x~40|table|wal|stockholm-coffee-table-walnut-veneer-90353078
# dine|Dining and bar tables
SANDSBERG|Table, black|149|110x67x~75|table|bk|sandsberg-table-black-s09420394
VIHALS|Square table, white|169|74x74x~74|table|w|vihals-table-white-white-s29578519
VIHALS|Table, white|249|125x74x~74|table|w|vihals-table-white-white-s69578517
VIHALS|Round table, white|249|107x107x~74|tulip|w|vihals-table-white-white-s29589971
PINNTORP|Table, light brown/white pine|399|125x75x~75|table|oak,w|pinntorp-table-light-brown-stained-white-stained-pine-10529468
ÅLHULT|Small table, black/brown|399|80x74x~75|table|wal,bk|alhult-table-black-brown-30600798
VIHALS|Extendable table 120 cm, white|439|120x74x~74|table|w|vihals-extendable-table-white-10592737
SKOGSTA|Counter table 74 cm, acacia/black|499|74x74x~95|table|aca,bk|skogsta-table-counter-height-acacia-black-00620910
STENSELE|Round bar table, anthracite|499|70x70x~104|tulip|an|stensele-bar-table-anthracite-anthracite-s79288225
STENSELE|Square bar table, anthracite|539|70x70x~104|table|an|stensele-bar-table-anthracite-anthracite-s79323926
HAUGA|Table, white/birch veneer|599|168x74x~75|table|bi,w|hauga-table-white-birch-veneer-90579218
NÄSINGE|Table, dark brown/beech|599|130x80x~75|table|wal,bb|naesinge-table-dark-brown-stained-beech-veneer-10587509
NÄSINGE|Table, white|599|130x80x~75|table|w|naesinge-table-white-50587507
LISABO|Table, ash veneer|699|140x78x~74|table|ash|lisabo-table-ash-veneer-80365717
ÅLHULT|Table, beige/brown|699|170x80x~75|table|oak,be|alhult-table-beige-brown-50600764
ÅLHULT|Extendable table 120 cm, black/brown|799|120x80x~75|table|wal,bk|alhult-extendable-table-black-brown-80600791
NORDVIKEN|Bar table, black|799|140x80x105|table|bk|nordviken-bar-table-black-10369610
VOXLÖV|Dining table, light bamboo|899|180x90x~75|table|bam|voxloev-dining-table-light-bamboo-60449266
NORDEN|Gateleg table opened to 152 cm, birch|899|152x80x~74|table|bi|norden-gateleg-table-birch-80423883
SKOGSTA|Counter table 150 cm, acacia/black|899|150x74x~95|table|aca,bk|skogsta-table-counter-height-acacia-black-70620681
TONSTAD|Table 150 cm, brown stained oak|1099|150x80x~75|table|wal|tonstad-table-brown-stained-oak-veneer-80600060
SKOGSTA|Table 160 cm, acacia/black|1149|160x81x74|table|aca,bk|skogsta-table-acacia-black-80491773
NORDVIKEN|Extendable table 152 cm, antique stain|1399|152x95x~75|table|oak|nordviken-extendable-table-antique-stain-40488560
SKOGSTA|Table 180 cm, acacia|1499|180x101x74|table|aca|skogsta-table-acacia-60491774
TONSTAD|Table 200 cm, oak veneer|1499|200x85x~75|table|oak|tonstad-table-oak-veneer-80594059
BERGSHYTTAN|Table 240 cm, birch veneer|1499|240x93x~75|table|bi|bergshyttan-table-tinted-effect-birch-veneer-60608236
TJÄRKIL|Table 180 cm, black/walnut veneer|1599|180x100x~75|table|wal,bk|tjaerkil-table-black-walnut-veneer-70630449
SKOGSTA|Dining table 235 cm, acacia/black|1699|235x100x~74|table|aca,bk|skogsta-dining-table-acacia-black-40419265
STRANDTORP|Extendable table 150 cm, brown|1999|150x95x~75|table|wal|strandtorp-extendable-table-brown-70400896
ROSENTORP|Extendable table 160 cm, black|2499|160x110x~75|table|bk|rosentorp-extendable-table-black-20568242
MÖRBYLÅNGA|Table 220 cm, brown stained oak|3149|220x100x~74|table|aca|moerbylanga-table-oak-veneer-brown-stained-80365802
# desk|Desks
TORALD|Desk, white|79|65x40x~75|deskt|w|torald-desk-white-70493956
LINNMON / ADILS|Table 100x45, white|109|100x45x~74|deskt|w|linnmon-adils-table-white-s29590154
LINNMON / ADILS|Table 100x60, white|129|100x60x~74|deskt|w|linnmon-adils-table-white-s09246408
LAGKAPTEN / ADILS|Desk 120 cm, white|149|120x60x~74|deskt|w|lagkapten-adils-desk-white-s09416759
LAGKAPTEN / ADILS|Desk 140 cm, white|169|140x60x~74|deskt|w|lagkapten-adils-desk-white-s39417154
MICKE|Desk 73 cm, white|199|73x50x~75|desk|w,w|micke-desk-white-80354281
PÅHL|Children's desk, white|209|96x58x~72|deskt|w|pahl-desk-height-adjustable-white-s69619344
LAGKAPTEN / LINNMON|L-shaped desk, oak effect/white|258|120x160x~74|ldesk|wo,w|lagkapten-linnmon-l-shaped-desk-white-stained-oak-effect-white-s99627979
TROTTEN|Desk 120 cm, ash effect/white|299|120x70x~75|deskt|ash,w|trotten-desk-ash-effect-white-s99621920
KALLAX|Desk, oak effect|299|111x39x~75|deskt|wo|kallax-desk-white-stained-oak-effect-70585102
MICKE|Desk 105 cm, white|399|105x50x~75|desk|w,w|micke-desk-white-80354276
TROTTEN|Desk 140 cm, white|399|140x80x~75|deskt|w|trotten-desk-white-s39429557
RELATERA|Desk, white|399|117x60x~75|deskt|w|relatera-desk-white-s99560083
LAGKAPTEN / ALEX|Desk 120 cm with drawers, white|418|120x60x~73|desk|w,w|lagkapten-alex-desk-white-s09416820
LAGKAPTEN / ALEX|Desk 140 cm with drawers, white|438|140x60x~73|desk|w,w|lagkapten-alex-desk-white-s29431928
MICKE|Desk 142 cm, white|449|142x50x~75|desk|w,w|micke-desk-white-40354278|t1
LAGKAPTEN / ALEX|Desk 200 cm with drawers, oak effect|488|200x60x~73|desk|wo,w|lagkapten-alex-desk-white-stained-oak-white-s89607670|t1
UTESPELARE|Gaming desk, black|599|160x80x~75|deskt|bk|utespelare-gaming-desk-black-40500350
MALM|Desk with pull-out panel, white|699|151x65x~73|desk|w,w|malm-desk-with-pull-out-panel-white-20361152
MITTZON|Desk 160 cm, white|899|160x80x~75|deskt|w|mittzon-desk-white-s69529089
ALEX|Drawer unit, white|299|36x~58x70|drawers|w|alex-drawer-unit-white-40473549|r5n1
# light|Floor lamps
BARLAST|Floor lamp, black/white|49|~28x~28x150|lamp|#fbf7ee,bk|barlast-floor-lamp-black-white-50437810
STRANDAD|Floor lamp, white/black|59|~28x~28x~140|lamp|#fbf7ee,bk|strandad-floor-lamp-white-black-70594837
TÅGARP|Floor uplighter, black/white|59|~28x~28x~180|uplight|w,bk|tagarp-floor-uplighter-black-white-20464051
LERSTA|Reading lamp, aluminium|99|~26x~30x~130|lamp|st,st|lersta-floor-reading-lamp-aluminium-chrome-effect-60110901
STRÅLA|LED floor lamp, wood|99|~22x~22x~110|column|#ffe9bd,pi|strala-led-floor-lamp-matchstick-shaped-wood-30645607
BLÄNKFYR|Floor lamp, nickel-plated|129|~48x~48x151|blankfyr|#f6f4ee,#aaa297|blaenkfyr-floor-lamp-nickel-plated-00566692
HÅRSLINGA|Floor lamp, black|99|~28x~28x~145|lamp|#3a3a3d,bk|harslinga-floor-lamp-black-00556495
RÖDFLIK|Reading lamp, grey-green|139|~26x~30x~140|lamp|gg,gg|roedflik-floor-reading-lamp-grey-green-80563576
ÅRSTID|Floor lamp, brass/white|149|~34x~34x~155|lamp|#fff2dc,#c39a4e|arstid-floor-lamp-brass-white-40321320
VIDJA|Floor lamp, white|149|~36x~36x138|column|#fff4dc,w|vidja-floor-lamp-white-80309203
ÖKENSAND|Floor lamp, beech/white|189|~38x~38x~150|lamp|#fff2dc,bi|oekensand-floor-lamp-beech-white-00541531
IKEA PS 2026|Floor uplighter 182 cm, dark red|199|~61x~28x~134|pslamp|#5f2a32|ikea-ps-2026-floor-uplighter-dark-red-60608514
FLYGHÖJD|Floor lamp, brass/green-grey|199|~32x~32x~150|lamp|gg,#c39a4e|flyghoejd-floor-lamp-brass-green-grey-30543840
LAUTERS|Floor lamp, ash/white|229|62x62x151|lauters|#f6f3ea,ash|lauters-floor-lamp-ash-white-40405046
KLÖVING|Floor lamp, anthracite|169|~42x~28x147|kloving|#2e3033|kloeving-floor-lamp-anthracite-20573559
HEKTAR|Floor lamp, dark grey|259|~40x~40x~180|lamp|#4a4c50,an|hektar-floor-lamp-dark-grey-60216549
REGNSKUR / SKAFTET|Arched floor lamp, turquoise/black|295|~169x~52x214|arch|#8fadb5,#1f2022|regnskur-skaftet-floor-lamp-arched-turquoise-black-s59535830
HEKTAR|Floor lamp with 3 spots, brown-red|299|~50x~30x176|hektar3|#96443a|hektar-floor-lamp-with-3-spot-brown-red-40577467
UPPVIND|Floor lamp, brass/white|299|~38x~38x150|lamp|#fff2dc,#c39a4e|uppvind-floor-lamp-brass-plated-white-60488291
NYFORS|Floor lamp, nickel/white|299|~42x~42x~155|lamp|#fff6ea,st|nyfors-floor-lamp-nickel-plated-white-10303110
VARPTROSS|Floor lamp, bamboo|349|~45x~45x118|column|#e9c58c,bam|varptross-floor-lamp-bamboo-20601227
MOSSPLYM|Floor uplighter, white glass/oak|349|~32x~32x180|uplight|w,oak|mossplym-floor-uplighter-reading-lamp-opal-white-glass-oak-80601248
STOCKHOLM 2025|Floor lamp 159 cm, white textile/brass-plated|399|50x50x159|slab|#f3f1e8,#a08a57,#c4baa4|stockholm-2025-floor-lamp-white-textile-brass-plated-40585924
SIMRISHAMN|Floor lamp, chrome/white glass|399|~34x30x158|trio|#fbf7ee,#c4c8cc|simrishamn-floor-lamp-chrome-plated-opal-white-glass-50437768
# tlamp|Table lamps
BARLAST|Table lamp, black/white|25|~18x~18x31|lamp|#fbf7ee,bk|barlast-table-lamp-black-white-80504563|q1
STRANDAD|Table lamp, white/black|29|~18x~18x29|lamp|#fbf7ee,bk|strandad-table-lamp-white-black-40594848|q1
SPETSBOJ|Table lamp, orange|39|~18x~18x22|lamp|or,or|spetsboj-table-lamp-dimmable-orange-10643322|q1
TOKABO|Table lamp, white glass|45|~14x~14x~22|column|#fff4dc,w|tokabo-table-lamp-glass-opal-white-60358015|q1
STORSEGEL|Table lamp, ash/white|45|~20x~20x~32|lamp|#fff2dc,ash|storsegel-table-lamp-ash-white-30573573|q1
BLÅSVERK|Table lamp, beige|49|~20x~20x36|lamp|be,be|blasverk-table-lamp-beige-90520930|q1
FADO|Table lamp, white|79|25x25x~24|globe|#fff4dc,w|fado-table-lamp-white-10096375|q1
SOLKLINT|Table lamp, brass/grey glass|79|~22x~22x28|globe|#d9cfc0,#c39a4e|solklint-table-lamp-brass-grey-clear-glass-90464279|q1
ÅRSTID|Table lamp, brass/white|89|~22x~22x~55|lamp|#fff2dc,#c39a4e|arstid-table-lamp-brass-white-60321376|q1
HÖGVIND|Table lamp, nickel-plated/grey glass|99|22x22x25|hogvind|#96989f,#34495c|hoegvind-table-lamp-nickel-plated-grey-glass-00568224|q1
NYMÅNE|Table lamp, white|129|~18x~18x33|lamp|#fff6ea,w|nymane-table-lamp-white-00594322|q1
DEJSA|Table lamp, beige/white glass|139|~22x~22x28|globe|#fff2d6,be|dejsa-table-lamp-beige-opal-white-glass-60404989|q1
VARPTROSS|Table lamp, bamboo|149|~24x~24x26|column|#e9c58c,bam|varptross-table-lamp-bamboo-50601235|q1
AKTERSPRING|Table lamp, white glass/brass|199|~20x~20x39|globe|#fff2d6,#c39a4e|akterspring-table-lamp-opal-white-glass-brass-plated-70591650|q1
SNÖBYAR|Table lamp, turquoise ceramic|199|~30x~30x52|lamp|#d8d6d0,tq|snoebyar-table-lamp-grey-turquoise-ceramic-grey-70459839|q1
BLIDVÄDER|Table lamp, off-white ceramic|249|~32x~32x50|lamp|be,ow|blidvaeder-table-lamp-off-white-ceramic-beige-60514167|q1
# rug|Rugs
TIPHEDE|Flatwoven rug, natural/black|55|180x120x~1|rug|#ddd3bd,#2c2b2c|tiphede-rug-flatwoven-natural-black-00456759|pstripe
ÄRENDE|High pile rug, off-white|39|80x80x~2|rug|ow,#ddd6c6|aerende-rug-high-pile-off-white-10628779|pplain
SJÖINGENJÖR|Low pile rug, beige/brown|79|150x80x~1|rug|#c9b08e,#8a6a4a|sjoeingenjoer-rug-low-pile-beige-brown-20641186|pcheck
MORUM|In/outdoor rug, beige|79|150x60x~1|rug|be,#c4b596|morum-rug-flatwoven-in-outdoor-beige-70624170|pweave
VALLABY|Children's rug, green|69|133x100x~1|rug|#7fae6a,#5d8c4d|vallaby-rug-green-90548217|pplain
LOKALTÅG|Low pile rug, beige/grey|99|150x80x~1|rug|be,g|lokaltag-rug-low-pile-beige-grey-40623233|pweave
STÄPPSPARV|Children's rug, beige|99|160x100x~1|rug|be,#c4b596|staeppsparv-rug-beige-40603027|pplain
BARNDRÖM|Children's rug, pink hearts|169|160x133x~1|rug|pk,#cc6f7b|barndroem-rug-pink-60548209|pdots
STOENSE|Low pile rug, off-white|199|150x80x~2|rug|ow,#ddd6c6|stoense-rug-low-pile-off-white-60426806|pplain
JÄRNVÄG|Runner, pink/beige ornament|199|250x80x~1|rug|#dba39a,#efdcc6,#b9746c|jaernvaeg-rug-low-pile-ornament-pattern-pink-beige-90623075|pornament
VÄXELFEL|Low pile rug, blue waves|199|195x133x~1|rug|#5f86ad,#86a8c8|vaexelfel-rug-low-pile-blue-70638704|pwave
LOHALS|Flatwoven rug, natural jute|249|195x133x~1|rug|#c9a978,#b28f5d|lohals-rug-flatwoven-natural-50511287|pweave
STOENSE|Round low pile rug, off-white|269|130x130x~2|rug|ow,#ddd6c6|stoense-rug-low-pile-off-white-80426805|pplain o1
MORUM|In/outdoor rug, beige|299|230x160x~1|rug|be,#c4b596|morum-rug-flatwoven-in-outdoor-beige-00203564|pweave
ELSYSTEM|Low pile rug, multicolour|299|195x133x~1|rug|#e8dcc4,#c65a45,#2f6f8f|elsystem-rug-low-pile-multicolour-50597318|pornament
HOTELLRUM|High pile rug, blue/green|339|230x160x~2|rug|#4f7f8c,#dfe8df|hotellrum-rug-high-pile-blue-green-white-70578106|pcheck
JÄRNVÄG|Low pile rug, pink/beige ornament|399|230x160x~1|rug|#dba39a,#efdcc6,#b9746c|jaernvaeg-rug-low-pile-ornament-pattern-pink-beige-70623076|pornament
ONSEVIG|Low pile rug, multicolour floral|399|235x160x~1|rug|#7c3b3b,#d9b98a,#33506b|onsevig-rug-low-pile-multicolour-70618541|pornament
ÄRENDE|Large high pile rug, off-white|399|300x200x~2|rug|ow,#ddd6c6|aerende-rug-high-pile-off-white-50628782|pplain
MARKBLÅMME|Low pile rug, multicolour check|499|230x160x~1|rug|#e6d9c0,#8f5b4a|markblamme-rug-low-pile-multicolour-check-pattern-70625706|pcheck
LOKALTÅG|Large low pile rug, beige/grey|499|300x200x~1|rug|be,g|lokaltag-rug-low-pile-beige-grey-80623231|pweave
VÄXELFEL|Large low pile rug, off-white|499|300x200x~1|rug|ow,#d6cfbf|vaexelfel-rug-low-pile-off-white-70638723|pwave
STOENSE|Large low pile rug, off-white|699|300x200x~2|rug|ow,#ddd6c6|stoense-rug-low-pile-off-white-00426809|pplain
BLÅLJUS|Handwoven rug, natural/grey/brown check|849|240x170x~1|rug|#ddd3bd,#8a7f72|blaljus-rug-flatwoven-handwoven-natural-grey-brown-check-90610902|pcheck
BRÖNDEN|Handmade low pile rug, beige|1599|240x170x~2|rug|#d8c7a9,#c2ad89|broenden-rug-low-pile-handmade-beige-90480552|pwave
# decor|Plants and mirrors
FEJKA|Grass in pot, small|9|~15x~15x~22|plant|gr,g|fejka-artificial-potted-plant-in-outdoor-grass-30621003|q1kblade
FEJKA|Pilea, small|9|~16x~16x~20|plant|gr,w|fejka-artificial-potted-plant-in-outdoor-pilea-20600888|q1kfig
FEJKA|Alocasia, small|19|~24x~24x~36|plant|#3b6b45,bk|fejka-artificial-potted-plant-in-outdoor-alocasia-10600879|q1kblade
FEJKA|Monstera, small|29|~28x~28x~38|plant|#3f7d3c,w|fejka-artificial-potted-plant-in-outdoor-monstera-40615233|q1kfig
FEJKA|Areca palm, small|29|~28x~28x~45|plant|#5a9a4c,w|fejka-artificial-potted-plant-in-outdoor-areca-palm-80615226|q1kblade
FEJKA|Banana tree, small|29|~28x~28x~42|plant|#4b8a45,be|fejka-artificial-potted-plant-in-outdoor-banana-tree-10600898|q1kblade
FEJKA|Philodendron, green/pink|49|~32x~32x~45|plant|#8a7f5c,w|fejka-artificial-potted-plant-in-outdoor-philodendron-green-pink-60600891|q1kfig
FEJKA|Monstera, 19 cm pot|99|~55x~55x~90|plant|#3f7d3c,w|fejka-artificial-potted-plant-in-outdoor-monstera-60615246|kfig
FEJKA|Areca palm, 19 cm pot|99|~60x~60x~120|plant|#5a9a4c,be|fejka-artificial-potted-plant-in-outdoor-areca-palm-80600890|kblade
FEJKA|Bamboo, 21 cm pot|199|~55x~55x~150|plant|#6a9a45,bk|fejka-artificial-potted-plant-in-outdoor-bamboo-20610608|kfig
FEJKA|Bird of paradise, 23 cm pot|249|~70x~70x~180|plant|#4b8a45,an|fejka-artificial-potted-plant-in-outdoor-bird-of-paradise-30610603|kblade
FEJKA|Weeping fig, 21 cm pot|249|~60x~60x~160|plant|#37703a,be|fejka-artificial-potted-plant-in-outdoor-weeping-fig-10615277|kfig
LILJETRÄD|Mirror 30x115, white|79|30x~8x115|mirror|w|liljetraed-mirror-white-00592101
NISSEDAL|Mirror 40x150, white|129|40x~8x150|mirror|w|nissedal-mirror-white-90320323
VÄRSNÄS|Standing mirror, bamboo|159|30x~30x150|mirror|bam|vaersnaes-standing-mirror-bamboo-60543202
NISSEDAL|Mirror 65x150, white|179|65x~8x150|mirror|w|nissedal-mirror-white-10320322
KNAPPER|Standing mirror, white|199|48x~40x160|mirror|w|knapper-standing-mirror-white-80396243
NYPONBUSKE|Mirror 65x135, black|199|65x~8x135|mirror|bk|nyponbuske-mirror-black-70609891
LINDBYN|Mirror 60x170, black|299|60x~8x170|mirror|bk|lindbyn-mirror-black-60597233
IKORNNES|Standing mirror, ash|399|52x~45x167|mirror|ash|ikornnes-standing-mirror-ash-10298397
HOVET|Mirror 78x196, black|499|78x~8x196|mirror|bk|hovet-mirror-black-50515916
# hall|Hallway and benches
TRONES|Shoe cabinet, white|99|52x18x39|drawers|w|trones-shoe-cabinet-storage-white-80397308|r1n1
TRONES|Shoe cabinet, black|99|52x18x39|drawers|bk|trones-shoe-cabinet-storage-black-30397315|r1n1
BISSA|Shoe cabinet, 2 compartments, white|149|49x28x93|drawers|w|bissa-shoe-cabinet-with-2-compartments-white-50530257|r2n1
BISSA|Shoe cabinet, 3 compartments, black-brown|199|49x28x135|drawers|bb|bissa-shoe-cabinet-with-3-compartments-black-brown-40530210|r3n1
KLEPPSTAD|Shoe cabinet, white|359|80x35x117|cab|w|kleppstad-shoe-cabinet-storage-white-90508914|n2
BRUSALI|Shoe cabinet, 3 compartments, brown|399|61x30x130|drawers|wal|brusali-shoe-cabinet-with-3-compartments-brown-00267607|r3n1
MACKAPÄR|Shoe cabinet, white|399|80x35x102|cab|w|mackapaer-shoe-cabinet-storage-white-80334759|n2
STÄLL|Shoe cabinet, 4 compartments, white|449|96x17x90|drawers|w|staell-shoe-cabinet-with-4-compartments-white-40530267|r2n2
GULLABERG|Shoe cabinet, 4 compartments, white|499|105x22x107|drawers|w|gullaberg-shoe-cabinet-with-4-compartments-white-70587709|r2n2
STÄLL|Shoe cabinet, 3 compartments, white|599|79x29x148|drawers|w|staell-shoe-cabinet-with-3-compartments-white-10530264|r3n1
STÄLL|Shoe cabinet, 4 compartments, oak veneer|699|96x17x90|drawers|oak|staell-shoe-cabinet-with-4-compartments-oak-veneer-20530230|r2n2
RAGGBERG|Bench with shoe storage, pine|129|60x35x45|table|pi|raggberg-bench-with-shoe-storage-pine-80611129|s1b1
NIPÅSEN|Bench with shoe storage, black|149|79x35x52|table|bk|nipasen-bench-with-shoe-storage-black-00586143|s1b1
PERJOHAN|Bench with storage, pine|225|100x~34x~45|block|pi|perjohan-bench-with-storage-pine-20501317
TJUSIG|Bench with shoe storage, black|259|108x34x50|table|bk|tjusig-bench-with-shoe-storage-black-10160861|s1b1
HEMNES|Bench, white|299|83x~37x~65|table|w|hemnes-bench-white-30484299|b1
MACKAPÄR|Storage bench, white|299|100x37x52|cab|w|mackapaer-storage-bench-with-sliding-doors-white-80544489|n2
SMÅSTAD|Bench with toy storage, white|375|90x52x48|block|w|smastad-bench-with-toy-storage-white-white-s99389153
SKOGSTA|Bench with storage, acacia/black|490|120x~40x~46|table|aca,bk|skogsta-bench-with-storage-acacia-black-90593808|s1b1
TOLKNING|Bench with storage, rattan|599|120x~40x~46|block|rat|tolkning-bench-with-storage-handmade-rattan-60512658
VALTORP|Bench with storage, beige/brown|599|103x~45x~45|pouf|#a3896c|valtorp-bench-with-storage-viarp-beige-brown-70572784
BERGSHYTTAN|Bench 210 cm, birch veneer|600|210x38x~45|table|bi|bergshyttan-bench-tinted-effect-birch-veneer-10608234|b1
# kids|Children
MAMMUT|Children's chair, white|50|~39x~36x~67|chair|w|mammut-childrens-chair-in-outdoor-white-90365364
LÄTT|Children's table with 2 chairs, white/pine|99|~63x~48x~45|table|w,pi|laett-childrens-table-with-2-chairs-white-pine-10178413|b1
RESÖ|Children's picnic table|229|~92x~89x~49|table|aca|resoe-childrens-picnic-table-light-brown-stained-50228326|b1
TROFAST|Storage with boxes, white|262|99x44x56|cubby|w|trofast-storage-combination-with-boxes-white-white-s29606715|r2n3
FLISAT|Children's table, light wood|299|83x58x~48|table|pi|flisat-childrens-table-30298419|b1
SILLTRUT|Play kitchen, grey|299|68x40x100|playk|g|silltrut-kitchen-for-children-grey-00544493
TROFAST|Storage frame, pine|399|93x44x53|cubby|pi|trofast-frame-light-white-stained-pine-30368836|r2n3
# kitchen|Kitchen
VESKEN|Shelf unit, white|39|37x23x101|rack|w|vesken-shelf-unit-white-20307867|r4
JUTTERSBO|Trolley, grey-green|59|36x36x~60|cart|gg|juttersbo-trolley-grey-green-60532152
HORNAVAN|Trolley, white|69|26x48x77|cart|w|hornavan-trolley-white-50243968
RÅSKOG|Small trolley, pink|79|28x38x61|cart|pk|raskog-trolley-pink-60629719
RÅSKOG|Trolley, red-brown|99|35x45x77|cart|#7c2b25|raskog-trolley-red-brown-20637207
NISSAFORS|Trolley, white|99|51x30x83|cart|w|nissafors-trolley-white-90465735
LOSHULT|Trolley, pine|199|38x38x82|cart|pi|loshult-trolley-pine-00595741
BEKVÄM|Kitchen trolley, birch|279|58x50x~85|island|bi,bi|bekvaem-kitchen-trolley-birch-10240349
ÖVNING|Trolley, white/grey-green|299|54x33x~80|cart|gg|oevning-trolley-white-grey-green-80517004
KUNGSFORS|Kitchen trolley, stainless steel|499|60x40x~90|island|st,st|kungsfors-kitchen-trolley-stainless-steel-90334933
BROR|Trolley, black/pine plywood|650|85x55x~88|island|bk,pi|bror-trolley-black-pine-plywood-40333851
RÖNNINGE|Trolley, birch|719|78x39x~90|island|bi,bi|roenninge-trolley-birch-70507492
FÖRHÖJA|Kitchen trolley, birch|799|100x43x~90|island|bi,bi|foerhoeja-kitchen-trolley-birch-70177024
RESARÖ|Mobile drop-leaf table with storage, pine|999|~80x~60x~90|island|pi,pi|resaroe-mobile-drop-leaf-table-w-storage-pine-30581573
TORNVIKEN|Kitchen island, off-white/oak|1699|126x77x~90|island|ow,oak|tornviken-kitchen-island-off-white-oak-30402246
RIMFORSA|Work bench, stainless steel/bamboo|1999|120x64x92|island|st,bam|rimforsa-work-bench-stainless-steel-bamboo-60369820
VADHOLMA|Kitchen island, black/oak|2999|126x79x90|island|bk,oak|vadholma-kitchen-island-black-oak-80359189
# bath|Bathroom
BJÖRKÅN|Wash-basin with mixer tap, white|374|54x40x~85|vanity|w|bjoerkan-wash-basin-w-water-trap-mixer-tap-white-s49546725
ENHET / TVÄLLEN|Wash-stand with drawers 44 cm, white|624|44x43x65|vanity|w|enhet-tvaellen-wash-stnd-w-drawers-wash-basin-white-s99616042
HAVBÄCK / ORRSJÖN|Wash-stand with doors 62 cm, beige|799|62x49x69|vanity|be|havbaeck-orrsjoen-wash-stnd-w-doors-wash-basin-beige-s59633029
ENHET / TVÄLLEN|Wash-stand with doors 64 cm, white|824|64x43x65|vanity|w|enhet-tvaellen-wash-stnd-w-doors-wash-basin-white-s39615936
HAVBÄCK / ORRSJÖN|Wash-stand with drawers 62 cm, beige|899|62x49x69|vanity|be|havbaeck-orrsjoen-wash-stnd-w-drawers-wash-basin-beige-s59633005
HAVBÄCK / ORRSJÖN|Wash-stand with doors 82 cm, beige/marble effect|1098|82x49x71|vanity|be|havbaeck-orrsjoen-wash-stnd-w-doors-wash-basin-beige-white-marble-effect-s09633159
ÄNGSJÖN / BACKSJÖN|Wash-stand with drawer 60 cm, oak effect|1144|60x48x~60|vanity|oak|aengsjoen-backsjoen-wash-stnd-w-drawer-wash-basin-oak-effect-s99632626
HAVBÄCK / ORRSJÖN|Wash-stand with drawers 102 cm, beige|1298|102x49x71|vanity|be|havbaeck-orrsjoen-wash-stnd-w-drawers-wash-basin-beige-white-marble-effect-s99633131
ÄNGSJÖN / LERSJÖN|Wash-stand 62 cm, oak/black marble effect|1318|62x49x79|vanity|oak|aengsjoen-lersjoen-wash-stnd-w-drawers-wash-basin-oak-effect-black-marble-effect-s89632896
TÄNNFORSEN / RUTSJÖN|Wash-stand with doors 62 cm, white|1444|62x49x74|vanity|w|taennforsen-rutsjoen-wash-stnd-w-doors-wash-basin-white-s99633287
HEMNES / RUTSJÖN|Wash-stand with drawers 82 cm, white|1689|82x49x95|vanity|w|hemnes-rutsjoen-wash-stnd-w-drawers-wash-basin-tap-white-s49546848
HEMNES / RUTSJÖN|Wash-stand with drawers 102 cm, white|1764|102x49x95|vanity|w|hemnes-rutsjoen-wash-stnd-w-drawers-wash-basin-tap-white-s69546828
ÄNGSJÖN / BACKSJÖN|Wash-stand with drawers 82 cm, oak effect|1793|82x49x71|vanity|oak|aengsjoen-backsjoen-wash-stnd-w-drawers-wash-basin-oak-effect-grey-stone-effect-s99632674
ÄNGSJÖN / ORRSJÖN|Wash-stand with drawers 102 cm, gloss white|1994|102x49x69|vanity|w|aengsjoen-orrsjoen-wash-stnd-w-drawers-wash-basin-high-gloss-white-s69632944
HYLLIS|Low shelving unit, grey|49|60x27x74|rack|st|hyllis-shelving-unit-in-outdoor-10428327|r3
HYLLIS|Shelving unit, grey|59|60x27x140|rack|st|hyllis-shelving-unit-in-outdoor-80278579|r4
IVÖSJÖN|Cabinet with doors, green|99|33x34x99|cab|gg|ivoesjoen-cabinet-with-doors-green-70573175|n1
FRÖSJÖN|Low shelving unit, black|129|40x~30x96|rack|bk|froesjoen-shelving-unit-black-90574918|r3
FRÖSJÖN|Shelving unit, black|179|40x~30x156|rack|bk|froesjoen-shelving-unit-black-70574919|r5
MUSKAN|Storage bench, white|179|58x38x~48|block|w|muskan-bench-white-50562465
MUSKAN|Shelving unit, white|199|37x~30x140|rack|w|muskan-shelving-unit-white-30562466|r4
NYSJÖN|High cabinet, white|349|30x~30x190|cab|w|nysjoen-high-cabinet-white-40470862|n1
ENHET|High cabinet with door, white|395|30x32x180|cab|w|enhet-high-cabinet-with-door-white-90623037|n1
HAGAÅN|Open cabinet, oak effect|395|40x48x63|shelf|oak|hagaan-open-cabinet-oak-effect-80535512|r2n1
MOSSJÖN|Glass-door cabinet, anthracite|499|60x34x146|glass|an|mossjoen-glass-door-cabinet-with-2-doors-anthracite-40573172|r4n2
STOREDAMM|Shelving unit, acacia|499|60x~35x141|rack|aca|storedamm-shelving-unit-acacia-70576169|r4
`;
