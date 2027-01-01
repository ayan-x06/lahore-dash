// Wardrobe details in the menu portrait and the depth-buffered runner.
function portraitBody(r){
 const a=r.accent,c=r.coat,k=r.kind
 if(k==='classic')return
 if(['jersey','race','safety','racer','music','shades','puffer'].includes(k)){
  round(-29,-23,58,42,9,gradient(-30,30,shade(c,.78),c,shade(c,1.22),c))
  for(let u of sides)line(a,4,14*u,-26,29*u,-16,26*u,11)
  if(k==='puffer')for(let j=-17;j<=12;j+=9)line(shade(c,.71),2,-28,j,0,j+2,28,j)
  if(k==='safety')for(let j of [0,10])line(a,5,-28,j,27,j)
  else text(r.mark,0,8,23,a)
 }else{
  for(let u of sides){
   for(let j=-20;j<18;j+=9){
    const x=u*26
    path(a,[[x,j-2],[x+2,j],[x,j+3],[x-2,j]])
   }
   line(a,2,-20*u,17,-7*u,20)
  }
 }
 if(['jewel','racer','ceramic','kite','explorer','stars'].includes(k)){
  line(a,8,-23,-29,-4,-17,22,-29)
  line(shade(a,.73),2,-23,-27,-4,-14,22,-27)
  if(['kite','jewel','explorer'].includes(k)){
   line(a,12,-21,-26,-14,-5,-22,33,-28,44)
   for(let d=-1;d<=1;d++)line(shade(a,.84),2,-28+3*d,42,-33+3*d,49)
  }
 }
 if(['glasses','courier','pack','drum','aviator'].includes(k)){
  line('#221d2a',7,21,-30,-25,28);line(a,2,20,-30,-26,28)
  if(k==='glasses'){round(-17,2,34,23,5,'#253040');round(-12,-1,10,5,2,'#312737');oval(1,14,10,10,'#d4a85a');oval(1,14,8,8,'#142230');oval(-1,12,3,3,'#78c0d0')}
  if(k==='drum'){
   g.save();g.translate(5,26);g.rotate(-.19)
   round(-39,-21,75,44,8,vertical(-20,20,'#6a2725','#cb5e2b','#6a2725'))
   for(let j=-35;j<=21;j+=14)line('#f0c288',2,j,-18,j+7,20,j+14,-18)
   oval(34,0,10,22,'#e29a37');oval(35,0,8,19,'#fff0bc')
   g.restore()
  }
 }
 if(k==='chef'){round(-19,-13,38,66,6,'#fff4e1');round(-13,23,26,14,3,'#e7d5bc');for(let j of [-6,6])for(let i of [-6,4,14])oval(j,i,2,2,'#784738')}
}
function portraitHead(r){
 let h=r.head,k=r.kind,a=r.accent,c=capTint(r),hair=r.hair
 let m=gradient(-43,43,shade(c,.59),shade(c,1.19),c,shade(c,.61))
 if(h==='quiff')return
 if(['bob','buns','tail','braid','visor','feather'].includes(h)){
  for(let u of sides){
   let len=h==='bob'?29:19
   oval(31*u,-4,8,len+6,hair)
   oval(30*u,9,3,5,a)
   if(h==='buns'){oval(32*u,-37,19,18,hair);line(a,5,u*18,-43,29*u,-26);oval(35*u,-43,10,5,'#ffffff1f')}
  }
  if(h==='tail'){oval(29,-44,18,16,a);oval(39,-36,16,18,hair);oval(43,-17,9,20,hair)}
  if(h==='braid'||h==='feather'){
   for(let j=0;j<7;j++)oval(-32-2*Math.sin(j*3),12+j*8,7-j*.48,8,hair)
   round(-38,58,10,6,3,a)
  }
  shape(hair,'M-35 -7 Q-48 -40 -10 -51 Q35 -59 38 -21 Q5 -34 -15 -16 L-34 -7')
 }
 if(h==='curls')for(let j=0;j<9;j++)oval(Math.sin(j*2)*31,-32+Math.cos(j*2)*14,12,13,j%2?hair:shade(hair,1.36))
 if(h==='cap'||h==='visor'){
  if(h==='cap'){round(-39,-54,78,38,15,m);oval(0,-54,5,4,c)}
  round(-38,-35,76,16,6,m)
  oval(-6,-19,45,6,shade(c,.62));oval(-7,-22,44,6,c);text(h==='cap'?'★':'ϟ',1,-30,19,h==='cap'?a:'#231b49')
 }
 if(['hijab','veil'].includes(h)){
  shape(m,'M-44 -14 Q-43 -56 -2 -56 Q45 -55 43 -8 L53 51 Q27 79 -2 64 L-47 50 Z')
  shape(gradient(-30,30,shade(r.skin,.83),shade(r.skin,1.36),r.skin),'M-31 -5 Q-8 -5 4 -26 Q18 -9 31 -9 Q34 31 0 36 Q-32 33 -31 -5')
  eyes(r)
  for(let u of sides)line(a,2,0,40,19*u,30,31*u,16,33*u,-4)
  line(a,3,-41,32,-27,48,0,56,23,49,39,32)
  if(h==='veil')for(let i=-2;i<=2;i++)oval(i*11,-33+Math.abs(i)*4,4,5,a)
 }
 if(['pakol','feather'].includes(h)){
  round(-37,-53,74,29,15,m);oval(0,-46,37,10,c)
  round(-42,-42,84,20,10,m);line(shade(c,.7),2,-37,-25,0,-22,37,-25)
  if(h==='feather'){
   line('#d14436',7,-39,-30,0,-26,39,-30)
   for(let i=0;i<7;i++)oval(18+i*2,-36-i*4,7-i*.56,9,'#fff6e7')
   oval(17,-31,6,6,a)
  }
 }
 if(['turban','safa','plume'].includes(h)){
  if(h==='plume')for(let j=-3;j<=3;j++){g.save();g.translate(0,-37);g.rotate(j*.28);oval(0,-21,8,24,j%2?a:r.coat);g.restore()}
  oval(0,-37,43,26,m)
  for(let j=0;j<3;j++){g.save();g.rotate((j%2?1:-1)*.23);const z=-41+j*8;round(-43,z-9,83,17,9,m);line(j===2?r.cloth:a,1.45,-36,z+7,33,z+6);g.restore()}
  if(h!=='turban'){oval(0,-33,8,11,'#ffdf87');oval(0,-33,5,7,r.coat)}
 }
 if(h==='beanie'){
  round(-38,-58,76,40,20,m);round(-41,-38,82,18,6,r.coat)
  for(let j=-33;j<=33;j+=6)line(a,1.1,j,-35,j,-22)
  oval(0,-57,12,12,r.coat)
 }
 if(h==='hardhat'||h==='helmet'||h==='pilot'){
  oval(0,-27,40,30,m);round(-42,-28,84,16,6,m)
  if(h==='hardhat'){round(-6,-58,12,35,5,shade(c,1.16));round(-46,-24,92,9,4,shade(c,.9));oval(0,-34,6,6,'#fff2bd');text('+',0,-30,13,'#126554')}
  else{
   for(let u of sides)round(35*u-9,-25,18,46,8,m)
   line(h==='pilot'?r.coat:a,7,0,-53,0,-31)
   if(h==='helmet'){round(-37,-16,74,26,10,'#0a1526');round(-32,-12,64,16,8,vertical(-12,4,'#55bce4','#093152'));line('#bde5ea',2,-26,2,-17,-10);round(-28,21,56,17,9,m);line(a,4,-14,30,14,30)}
  }
 }
 if(h==='chef'){
  for(let i=-1;i<2;i++)oval(i*24,-53+Math.abs(i)*6,22,22,m)
  round(-38,-46,76,27,8,m);line(r.cloth,5,-35,-26,35,-26)
 }
 if(h==='phones'){
  g.beginPath();g.arc(0,-9,43,Math.PI,Math.PI*2);g.strokeStyle=a;g.lineWidth=7;g.stroke()
  for(let u of sides){round(u*38-9,-12,18,31,8,r.coat);round(u*41-5,-9,10,23,5,a)}
 }
 if(['shades','aviator','glasses','courier'].includes(k)){
  line('#262036',3,-34,-4,34,-4)
  for(let u of sides){round(15*u-14,-8,28,20,8,'#221d2a');round(15*u-11,-6,22,15,6,k==='glasses'?'#795039':vertical(-8,12,'#58708a','#14142b'));if(k==='glasses')oval(15*u,0,5,6,'#1e1414')
  line(k==='courier'?a:'#fff9de',2,15*u-7,2,15*u-3,-4)}
 }
 if(k==='beard')shape(hair,'M-33 0 Q-11 22 0 12 Q13 21 33 0 L27 28 Q2 58 -27 27 Z')
 if(['beard','moustache','chef','drum','safety'].includes(k)){
  shape(hair,'M0 14 Q-13 11 -15 15 Q-19 19 -24 14 Q-22 26 -1 18 Q21 26 24 14 Q18 19 15 15 Q8 10 0 14')
 }
}
function runnerWear(r,head,bob,body,ball,limb,air){
 const tint=colorInt(capTint(r)),accent=colorInt(r.accent),shirt=colorInt(r.coat),hair=colorInt(r.hair),fabric=colorInt(r.cloth),h=r.head,k=r.kind
 const ring=(y,w,ht,c)=>body(0,head+y,-.032,[[0,w*.91,w*.88],[.021,w,w],[ht-.01,w,w],[ht,w*.91,w*.89]],c,0,0,18)
 const bulb=(x,y,z,s,c)=>ball(x,head+y,z,s,s*.94,s,c)
 if(h==='quiff'||h==='curls'||h==='buns'||h==='tail'){
  for(let i=0;i<8;i++){let a=i*Math.PI/4;bulb(.263*Math.cos(a),.171+.033*Math.sin(i*4),-.045+.239*Math.sin(a),h==='curls'?.181:.144,i%2?colorInt(shade(r.hair,1.24)):hair)}
  if(h==='quiff')ball(-.115,head+.349,-.099,.283,.143,.251,hair,-.24)
 }
 if(h==='cap'||h==='visor'){
  if(h==='cap'){ball(0,head+.211,-.045,.42,.275,.422,tint);bulb(0,.486,-.045,.05,tint)}
  ring(.059,.426,.109,tint);ring(.05,.427,.02,accent)
  if(h==='cap')ball(0,head+.123,.397,.107,.041,.027,accent)
  ball(0,head+.072,-.405,.366,.03,.201,tint)
 }
 if(h==='visor'||h==='tail'){
  bulb(.03,.26,.3,.114,accent)
  ball(.045+.135*Math.sin(phase+.35),head+.085,.426,.127,.26,.106,hair,-.26)
  bulb(.06+.152*Math.sin(phase),-.11,.524,.096,hair)
 }
 if(h==='buns')for(let u of [-1,1]){bulb(.29*u,.295,.056,.163,accent);bulb(.338*u,.331,.058,.177,hair)}
 if(h==='phones'){
  ring(.374,.206,.091,accent)
  for(let u of [-1,1]){
   limb([u*.226,head+.346,-.09],[u*.411,head+.021,.01],.046,.042,accent)
   ball(u*.393,head-.025,.005,.086,.169,.155,shirt);ball(u*.437,head-.02,.046,.065,.133,.122,accent)
  }
 }
 if(h==='bob')body(0,head-.235,-.035,[[0,.42,.363],[.029,.442,.393],[.33,.384,.392],[.51,.316,.33]],hair)
 if(h==='braid'||h==='feather'){
  for(let j=0;j<8;j++)bulb((j%2?.035:-.035)+j*.019*Math.sin(phase+.2*j),.067-j*.093,.333+j*.01,.101-j*.006,j===6?accent:hair)
 }
 if(h==='veil'||h==='hijab'){
  ball(0,head+.04,-.025,.406,.443,.412,shirt)
  body(0,head-.571,.015,[[0,.283,.265],[.15,.385,.334],[.31,.399,.379],[.59,.407,.393]],shirt)
  ring(-.49,.343,.032,accent)
  if(h==='veil')for(let j=-3;j<4;j++)bulb(j*.087,-.36+.028*Math.abs(j),.331-.01*j*j,.032,accent)
 }
 if(h==='feather'||h==='pakol'){
  ball(0,head+.331,-.028,.41,.151,.398,tint);ring(.175,.438,.156,tint)
  ring(.182,.44,.034,h==='feather'?shirt:colorInt('#b1916c'))
  if(h==='feather')for(let i=0;i<5;i++)bulb(.194+.026*i,.317+.074*i,.02,.085-i*.01,0xfffee9)
 }
 if(['turban','safa','plume'].includes(h)){
  if(h==='plume')for(let i=-3;i<=3;i++)limb([0,head+.32,-.025],[i*.094,head+.69-.032*Math.abs(i),-.02],.04,.06,i%2?accent:shirt)
  for(let i=0;i<3;i++)ball(0,head+.171+i*.103,-.044,.443-i*.022,.166,.432-i*.022,tint,.02,18,(i%2?1:-1)*.24)
  ring(.08,.435,.037,h==='turban'?accent:shirt)
  if(h==='safa')limb([-.208,head+.112,.30],[-.34+.055*Math.sin(phase),head-.506,.352],.081,.077,tint)
 }
 if(h==='beanie'){
  ball(0,head+.211,-.05,.391,.324,.401,tint);ring(.079,.432,.19,shirt)
  ring(.132,.44,.029,accent);bulb(0,.554,-.046,.124,shirt)
 }
 if(h==='chef'){
  ring(.083,.408,.312,tint);ring(.132,.418,.059,fabric)
  for(let u of [-1,0,1])bulb(u*.231,.423-.048*Math.abs(u),-.026,.221,tint)
 }
 if(['hardhat','helmet','pilot'].includes(h)){
  ball(0,head+.136,-.043,.421,.374,.426,tint)
  ring(.015,.435,.102,tint)
  if(h==='hardhat'){ring(-.011,.477,.052,tint);ball(0,head+.204,-.036,.08,.333,.424,0xffdc77)}
  else{
   ball(0,head+.154,-.028,.059,.379,.437,h==='pilot'?shirt:accent)
   for(let u of [-1,1])ball(.374*u,head-.044,.018,.081,.159,.148,shirt)
   ring(.038,.439,.036,0x1a2235)
  }
 }
 if(air)return
 if(['courier','glasses','pack','explorer'].includes(k)){
  const bag=k==='courier'?accent:k==='pack'?0xab471e:k==='explorer'?0x14716c:0x713820
  body(0,.99+bob,.236,[[0,.158,.082],[.058,.217,.121],[.37,.215,.122],[.458,.177,.089],[.487,.14,.048]],bag)
  ball(0,1.15+bob,.329,.183,.104,.056,shirt)
  ball(0,1.247+bob,.367,.14,.013,.019,k==='courier'?fabric:accent)
 }
 if(['safety','racer','race','puffer'].includes(k)){
  for(const y of [1.054,1.36])body(0,y+bob,.009,[[0,.314,.223],[.038,.315,.225]],accent)
 }
 if(k==='drum'||k==='jewel'||k==='kite'){
  limb([-.276,1.456+bob,.16],[.233,.92+bob,.211],.055,.05,k==='drum'?0x633621:accent)
  if(k==='drum')ball(.36,.901+bob,.06,.169,.204,.168,0xae4e26)
 }
}
