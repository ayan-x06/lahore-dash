// Materials for the railway, vehicles, and market. Draw once at high resolution.
const art={}
let seed=78
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function material(name,w,h,paint){
 const old=g,tex=document.createElement('canvas');tex.width=w;tex.height=h;g=tex.getContext('2d',{willReadFrequently:true})
 g.save();paint(w,h);g.restore();art[name]=tex;g=old
 let last=tex
 while(last.width>=128&&last.height>=128){
 let mip=document.createElement('canvas')
 mip.width=last.width>>1;mip.height=last.height>>1
 mip.getContext('2d',{willReadFrequently:true}).drawImage(last,0,0,mip.width,mip.height)
 last.small=mip;last=mip
 }
}
function grain(w,h,n=13){
 let img=g.getImageData(0,0,w,h),v=img.data
 for(let i=0;i<v.length;i+=4){let a=n*(random()-.5);v[i]+=a;v[i+1]+=a;v[i+2]+=a}g.putImageData(img,0,0)
}
function stops(a,b,...colors){let k=g.createLinearGradient(0,a,0,b);colors.forEach((c,i)=>k.addColorStop(i/(colors.length-1),c));return k}
function metal(y,h){return stops(y,y+h,'#283138','#f9f4dd','#9ba1a4','#495565','#161e27','#858784')}
function bar(x,y,w,h){round(x,y,w,h,h*.22,metal(y,h))}
function bolt(x,y,r=4){oval(x,y+1,r*1.2,r*1.2,'#15161ac0');oval(x,y,r,r,metal(y-r,r*2));line('#302d2a',.7,x-r*.4,y,x+r*.4,y)}
function bolts(x,y,w,count,r=3){for(let i=0;i<count;i++)bolt(x+w*i/(count-1),y,r)}
function rods(x,y,w,h,r=6){round(x,y,w,h,r,gradient(x,x+w,'#192431','#fffad9','#859191','#3b4351','#222835'))}
function lettering(t,x,y,h,fill,font='Arial',weight=900){g.fillStyle=fill;g.textAlign='center';g.font=weight+' '+h+'px '+font;g.fillText(t,x,y)}
function panel(x,y,w,h,k,r=3){
 round(x,y,w,h,r,'#141820bf');round(x+2,y+2,w-4,h-4,r,k)
 line('#fff7d557',1.6,x+r,y+3,x+w-r,y+3);line('#0a08144d',3,x+r,y+h-3,x+w-r,y+h-3)
}
function glass(x,y,w,h){
 panel(x-6,y-6,w+12,h+12,metal(y,h),18)
 round(x,y,w,h,14,'#0f171f')
 g.save();g.beginPath();g.roundRect(x+7,y+7,w-14,h-14,10);g.clip()
 rect(x,y,w,h,stops(y,y+h,'#102130','#28404c','#77919a','#cba981'))
 for(let i=0;i<24;i++){let hi=(.19+random()*.22)*h;rect(x+i*w/24,y+h-hi,w/24+1,hi,'#1a202ade')}
 for(let i=0;i<2;i++){let u=x+w*(.29+i*.45);round(u-w*.13,y+h*.53,w*.26,h*.34,16,'#1018246e');round(u-w*.08,y+h*.4,w*.16,h*.16,6,'#181a276e')}
 path('#fbefd327',[[x,y+h],[x+w*.47,y],[x+w*.68,y],[x+w*.21,y+h]])
 path('#fffcf018',[[x+w*.24,y+h],[x+w*.71,y],[x+w*.76,y],[x+w*.29,y+h]])
 rect(x,y,w,h*.17,vertical(y,y+h*.17,'#061119be','#06111900'));g.restore()
}
function wiper(x,y,s){
 line('#111721',6,x,y,x+49*s,y-55);line('#111721',7,x+15*s,y-44,x+106*s,y-73)
 line('#829096',1.7,x,y-2,x+49*s,y-57);bolt(x,y,7)
}
function lamp(x,y,r,k='#ffdda1'){
 for(let [s,c] of [[1.28,'#0d131a'],[1.15,metal(y-r,r*2)],[.97,'#212632'],[.81,k],[.58,'#fffce1']])oval(x,y,r*s,r*s,c)
 glow(x,y,r*1.95,k+'77')
}
function vent(x,y,w,h){
 panel(x,y,w,h,'#11151b',4)
 for(let i=5;i<h-4;i+=9)rect(x+4,y+i,w-8,5,vertical(y+i,y+i+5,'#a8ad9b','#253533'))
}
function flower(x,y,r,hue=0){
 g.save();g.translate(x,y)
 oval(0,0,r,r,'#142739');oval(0,0,r*.95,r*.95,hue?'#ed5632':'#ffcd56');oval(0,0,r*.89,r*.89,'#07384c')
 for(let i=0;i<12;i++){g.rotate(Math.PI/6);oval(0,-r*.58,r*.126,r*.29,i%2?'#ef3451':'#ffe391');oval(0,-r*.52,r*.066,r*.19,i%2?'#ffc43a':'#049d90')}
 oval(0,0,r*.33,r*.33,'#ffb800');oval(0,0,r*.24,r*.24,'#be1542');bolt(0,0,r*.13);g.restore()
}
function livery(x,y,w,h){
 rect(x,y,w,h,'#421b3c');rect(x,y+2,w,h-4,'#fcbb3c');rect(x,y+5,w,h-10,'#006072')
 let n=Math.floor(w/h),step=w/n
 for(let i=0;i<n;i++){let a=x+i*step;path(i%2?'#fa343e':'#ff9928',[[a,y+h/2],[a+step*.5,y+6],[a+step,y+h/2],[a+step*.5,y+h-6]]);oval(a+step*.5,y+h/2,h*.124,h*.124,'#fffccb')}
}
function railAssets(){
 material('cab',720,840,()=>{
 // Front of the power car, 3 metres wide. Window frames sit behind the projecting hood.
 let green=gradient(0,720,'#07272a','#0f6155','#147461','#0a554d','#083031')
 round(4,36,712,804,36,green)
 rect(5,215,710,283,gradient(0,720,'#c4aa7e','#ffeebd','#fff1cb','#e5cea8','#ad9478'))
 for(let u of [-1,1]){
 let a=360+u*170
 glass(a-144,244,288,212);wiper(a-70*u,451,u)
 panel(a-104,108,208,91,'#051c20',10)
 lettering('6007',a,179,72,'#fff1bd','monospace')
 bolts(a-96,151,192,2,4)
 for(let i=0;i<4;i++)bolt(360+u*334,240+i*75)
 }
 rect(5,453,710,56,vertical(453,509,'#00000000','#031a24a0'))
 panel(304,86,112,133,'#182627',15)
 lamp(360,123,22);lamp(360,180,22)
 for(let y of [200,510])bolts(9,y,701,35,2.2)
 for(let i=0;i<12;i++)bar(21+i*57,58,49,8)
 grain(720,840,18)
 })
 material('hood',620,365,()=>{
 round(0,0,620,365,21,gradient(0,620,'#00322f','#14725c','#0c5b4b','#095041','#042930'))
 rect(7,3,606,10,'#a4ba8e')
 path('#ffdf9f',[[0,55],[310,126],[620,55],[620,91],[310,162],[0,91]])
 path('#efb546',[[0,105],[310,177],[620,105],[620,116],[310,189],[0,116]])
 panel(120,24,380,59,'#092e30',6)
 lettering('PAKISTAN RAILWAYS',310,65,32,'#fff2c7','Arial')
 lettering('P  R',310,265,75,'#f8e3b5','Georgia')
 for(let u of sides){let a=310+u*205
 vent(a-68,176,136,85)
 lamp(a,305,26);bolt(a+49*u,307,7)
 bolts(a-71,155,142,6)}
 bolts(11,351,598,21)
 grain(620,365,24)})
 material('buffer',780,230,()=>{
 rect(37,0,706,200,stops(0,199,'#2c2b2a','#161d20','#313137'))
 for(let i=0;i<35;i++)rect(50+i*20,119,10,88,gradient(50+i*20,60+i*20,'#0b1218','#5d5b52'))
 panel(3,3,774,113,stops(3,113,'#fc6c3d','#ba2922','#8a171b'),9)
 bolts(14,15,750,24,4);bolts(14,101,750,24,4)
 for(let u of sides){
 let a=390+u*250
 panel(a-80,20,160,83,'#282b2c',7);bolts(a-68,30,136,5);bolts(a-68,90,136,5)
 lamp(a,57,45,'#454036');oval(a,57,49,49,metal(4,100));oval(a,60,47,47,vertical(0,111,'#3d4246','#151722'))
 line('#17161b',17,390+u*154,70,390+u*148,162,390+u*80,188,390+u*35,100)
 bolt(390+u*154,70,15)
 }
 panel(321,6,138,137,metal(0,155));panel(338,26,104,126,'#171b1a');panel(356,57,69,94,metal(40,80))
 grain(780,230,30)})
 material('coach',1600,400,()=>{
 rect(0,0,1600,400,stops(0,400,'#072732','#1c7261','#16614f','#073331'))
 rect(0,81,1600,190,stops(81,271,'#c1a77f','#f3dfad','#efd8aa','#b4936c'));rect(0,282,1600,7,'#e3c68d')
 for(let i=0;i<8;i++){
 let a=143+i*167;glass(a,106,132,131)
 for(let y=127;y<=226;y+=20)rect(a,y,132,4,'#151d22')
 rect(a-17,22,2,365,'#0000004f')
 bolts(a-15,379,164,9,2)
 }
 for(let a of [8,1470]){panel(a,22,122,356,'#14594a');glass(a+22,85,78,146);rods(a+9,220,6,105);bar(a+20,248,24,7);vent(a+18,300,86,51)}
 for(let x of [274,1086])lettering('PAKISTAN   RAILWAYS',x+116,57,26,'#fee0a9')
 lettering('LAHORE     •     RAWALPINDI',800,336,30,'#ffe3ad')
 rect(0,0,1600,28,vertical(0,28,'#101215a8','#10121500'));grain(1600,400,23)})
 material('engine',900,440,()=>{
 rect(0,0,900,440,vertical(0,440,'#145e55','#063437'));rect(0,95,900,157,'#d9bf91')
 glass(26,112,170,119);panel(224,22,155,388,'#125249');glass(248,103,111,116);rods(235,210,7,130)
 for(let i=0;i<4;i++){panel(390+i*125,34,122,356,'#0e554c');vent(397+i*125,59,108,160);vent(397+i*125,286,108,81)}
 lettering('6007',114,316,45,'#ffe6af');bar(0,404,900,13);grain(900,440,23)})
 material('bogie',850,200,()=>{
 for(let a of [130,425,720]){
 for(let [r,k]of [[94,'#090d14'],[83,metal(27,156)],[73,'#28272b'],[59,'#121519']])oval(a,104,r,r,k)
 }
 panel(40,18,770,61,metal(-20,141));for(let a of [130,425,720]){panel(a-64,45,128,97,'#292a2b');bolt(a,100,32);for(let j of [-1,1])for(let i=0;i<6;i++)bar(a+j*107-26,17+i*12,52,12)}
 bar(255,105,350,17);bolts(43,50,765,12,7);grain(850,200,28)})
}
function roadAssets(){
 material('lorry',800,1080,()=>{
 let lacquer=gradient(0,800,'#172339','#126983','#10acac','#035767','#0b202a')
 round(55,251,690,687,40,lacquer)
 for(let u of sides){
 let x=400+u*234
 round(x-58,870,116,207,20,'#14171b');for(let i=-4;i<=4;i++)rect(x+i*12,925,6,145,'#24252a')
 glass(400+u*158-145,346,290,210);wiper(400+u*158-46,539,1)
 rods(400+u*349-8,307,16,187);bar(400+u*349-33,319,66,11)
 panel(400+u*366-23,300,46,142,metal(285,179),14)
 }
 livery(56,564,688,39)
 for(let u of sides){let x=400+u*232;flower(x,688,80);panel(x-93,774,186,103,'#162934',17)
 lamp(x-42,825,32);lamp(x+42,825,32);rods(x+u*91-5,627,10,211)}
 panel(255,612,290,257,'#172124',26)
 for(let i=0;i<12;i++)bar(268,625+i*19,264,15)
 flower(400,734,60)
 panel(20,882,760,87,metal(879,100),20);livery(25,890,750,68)
 panel(319,899,162,48,'#ffcb4d',5);lettering('LHR 786',400,935,31,'#171920','monospace')
 for(let i=0;i<32;i++){let x=44+i*23,y=992+(i%4)*10
 for(let j=967;j<y;j+=9)bolt(x,j,5)
 oval(x,y+10,9,16,['#fe5022','#00ae94','#ffbc23','#f8396d'][i%4]);bolt(x,y,5)}
 // Scalloped painted crown, mirrors, hammered brass and rosettes.
 for(let [offset,k] of [[0,'#042636'],[7,'#eb9235'],[14,'#af182c'],[24,'#fdb639'],[32,'#053541']]){
 g.save();g.translate(400,offset);g.scale(1-offset*.0016,1-offset*.003)
 shape(k,'M-382 298 L-382 74 Q-322 146 -257 105 Q-178 145 -113 69 Q-60 59 0 3 Q60 59 113 69 Q178 145 257 105 Q322 146 382 74 L382 298Z');g.restore()}
 for(let u of sides){flower(400+u*278,212,78,1);flower(400+u*139,137,39);flower(400+u*340,149,23)}
 flower(400,94,51);panel(204,167,392,104,'#912037',19)
 lettering('ماشاءاللہ',400,246,75,'#fff5cd','serif')
 livery(20,282,760,49)
 for(let i=0;i<23;i++)oval(70+i*30,338,7,11,i%2?'#ffd328':'#ff644d')
 grain(800,1080,21)})
 material('truckSide',1024,640,()=>{
 rect(0,0,1024,640,'#0f6b6b')
 for(let i=0;i<5;i++){
 let x=6+i*203;panel(x,30,198,585,'#f78c32');panel(x+9,75,180,472,i%2?'#a32046':'#006571')
 for(let j=0;j<3;j++)flower(x+99,159+j*152,75,j%2)
 rods(x,1,15,630)}
 livery(0,0,1024,69);livery(0,552,1024,88);grain(1024,640,19)})
 material('tyre',300,300,()=>{
 for(let [r,k] of [[149,'#0e1014'],[137,'#252427'],[122,'#14151b'],[95,metal(55,190)],[72,'#162327'],[50,metal(102,98)],[37,'#ba3623']])oval(150,150,r,r,k)
 for(let i=0;i<12;i++)bolt(150+61*Math.cos(i*.5236),150+61*Math.sin(i*.5236),8);grain(300,300,28)})
 material('door',300,400,()=>{
 panel(0,0,300,400,vertical(0,400,'#19a68b','#0c394a'))
 glass(20,22,260,138);livery(4,180,292,35);flower(150,301,78)
 bar(215,228,63,11);rods(10,32,8,327);grain(300,400,20)})
 material('auto',520,610,()=>{
 round(202,436,116,174,36,'#22212b')
 round(33,34,454,454,53,gradient(0,520,'#033028','#189e69','#064338'))
 round(17,6,486,119,34,stops(6,125,'#fed753','#de9021','#422521'));glass(54,109,412,214);wiper(258,309,1)
 livery(26,332,469,41);lamp(260,443,42);bar(29,476,460,23)
 lettering('LAHORE',260,83,48,'#352222');for(let x of [102,418])flower(x,425,43)
 grain(520,610,17)})
}
function environmentAssets(){
 material('bed',1536,768,(w,h)=>{
 rect(0,0,w,h,'#594e4b')
 for(let i=0;i<34000;i++){
 let x=random()*w,y=random()*h,r=2+random()*6,v=Math.floor(45+random()*90)
 path('rgb('+v+','+(v*.88)+','+(v*.8)+')',[[x-r,y],[x-r*.6,y-r],[x+r,y-r*.65],[x+r*.6,y+r],[x,y+r*.6]])
 line('#201a1b7c',1,x-r,y,x,y+r*.6,x+r*.6,y+r)
 }
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
 let x=i*512+40,y=j*128+35
 rect(x+4,y+4,452,60,'#130f16b0')
 panel(x,y,432,51,stops(y,y+51,'#bd9576','#805439','#643d2b','#4e342c'),3)
 for(let m=0;m<80;m++)rect(x+random()*346,y+random()*46,random()*80,random()*2,random()>.4?'#280d0b42':'#efb97640')
 for(let u of sides){let a=x+216+u*137
 panel(a-32,y-1,64,53,'#342e2c')
 for(let t of sides){bolt(a+t*24,y+24,7);bar(a+t*18-7,y+13,14,26)}}
 }
 for(let i=0;i<3;i++)for(let u of sides){
 let a=i*512+256+u*137
 rect(a-32,0,68,768,gradient(a-32,a+36,'#140e1100','#100f13aa','#24191add','#3b272400'))
 }
 grain(w,h,35)})
 for(let kind=0;kind<5;kind++)material('wall'+kind,768,768,(w,h)=>{
 const stone=['#b65e42','#c08a56','#905642','#c88f6f','#788e80'][kind]
 rect(0,0,w,h,vertical(0,h,stone,'#633c37'))
 for(let j=0;j<55;j++)for(let i=-1;i<24;i++){
 let x=i*33+j%2*16;rect(x,j*14,32,13,random()<.5?'#eaa6792e':'#50182726')}
 for(let i=0;i<4;i++){
 let x=i*192+21
 for(let j=0;j<2;j++){let y=46+j*193
 round(x-4,y-9,157,177,3,'#61322c');round(x-2,y-13,155,177,3,'#dbac79')
 round(x+5,y-4,141,160,4,'#422a29')
 g.save();g.translate(x+11,y+5)
 shape('#c18a5a','M0 140 V36 Q0 20 21 22 Q30 6 44 10 Q57 8 64 0 Q72 8 84 10 Q100 6 108 22 Q128 20 128 36 V140 Z')
 g.translate(6,8);g.scale(.91,.94)
 shape(i%3?'#1d2730':'#59352b','M0 140 V36 Q0 20 21 22 Q30 6 44 10 Q57 8 64 0 Q72 8 84 10 Q100 6 108 22 Q128 20 128 36 V140 Z')
 for(let k=1;k<=3;k++)rect(32*k,21,5,119,'#7e503b')
 for(let k=0;k<10;k++)rect(3,38+10*k,123,3,'#905a3e')
 g.restore();rect(x-10,y+144,168,11,'#d5a379');rect(x-6,y+155,159,9,'#432624')
 }
 panel(x-12,460,174,296,vertical(460,756,'#191419','#5c382c'))
 for(let k=0;k<6;k++){
 rect(x,547+k*28,145,6,'#986644')
 for(let j=0;j<13;j++)rect(x+j*11,534+k*28,9,13,['#d7783a','#f2c667','#426e65','#975544'][Math.floor(random()*4)])}
 }
 for(let y of [0,210,401]){rect(0,y,w,31,stops(y,y+31,'#ffe8ae','#8c4e38','#b07854','#42251c'));rect(0,y+31,w,19,vertical(y+31,y+50,'#130c124f','#00000000'))}
 panel(10,428,748,98,['#28534b','#70332e','#233d54','#592439','#13635a'][kind])
 lettering(['لاہور بازار','چائے خانہ','کتاب گھر','پھول بازار','لاہور'][kind],382,499,64,'#ffdf9e','serif')
 rect(0,525,w,101,vertical(525,626,'#120e16bf','#120e1600'));grain(w,h,25)})
 material('awning',640,256,(w,h)=>{
 for(let i=0;i<16;i++){
 let x=i*40;rect(x,0,40,256,gradient(x,x+40,...(i%2?['#e4b687','#ffdfad','#d39f71']:['#9e3928','#d45331','#893128'])))}
 rect(0,0,w,h,vertical(0,256,'#180b085f','#ffdf9600'));grain(w,h,21)})
 material('balcony',768,100,()=>{
 rect(0,0,768,12,'#311d19');rect(0,0,768,3,'#e3b77b')
 for(let i=0;i<32;i++){let x=i*24;rect(x,8,6,88,'#2d2123');line('#3c2623',4,x,10,x+24,50,x,91)}
 rect(0,85,768,15,'#321918');rect(0,86,768,4,'#c18e62')})
 material('ramp',480,1024,()=>{
 rect(0,0,480,1024,gradient(0,480,'#06403d','#279783','#197b68','#3ab09b','#074443'))
 for(let i=0;i<32;i++){let y=i*32;rect(0,y,480,5,'#092f2f80');rect(0,y+5,480,2,'#adffe166');bolts(38,y+18,400,2)}
 for(let x of [0,448]){
 rect(x,0,32,1024,'#ffb922')
 for(let y=0;y<1024;y+=64)path('#27252b',[[x,y],[x+32,y+15],[x+32,y+48],[x,y+33]])}
 for(let y=36;y<980;y+=200)path('#fff4ba',[[77,y+90],[240,y],[403,y+90],[403,y+145],[240,y+55],[77,y+145]])
 grain(480,1024,27)})
 material('roof',512,1024,(w,h)=>{
 rect(0,0,w,h,gradient(0,w,'#393840','#dbd2b9','#949795','#6d7779','#d3cdbc','#474452'))
 for(let x=0;x<512;x+=22){rect(x,0,3,h,'#35323491');rect(x+4,0,2,h,'#ffefce83')}
 for(let y=0;y<1024;y+=256){bar(0,y,512,14);bolts(5,y+7,502,22)}
 for(let x of [7,487])rect(x,0,18,h,'#ffbd39')
 for(let y of [168,664]){panel(139,y,234,168,'#57606a');vent(152,y+12,208,140)}
 grain(w,h,24)})
 material('sky',2048,768,(w,h)=>{
 rect(0,0,w,h,stops(0,h,'#184e79','#4c99ba','#a4c6cd','#f7c388','#ffc491'))
 for(let k=0;k<86;k++){
 let x=random()*w,y=random()*555,r=18+random()*104
 for(let i=0;i<12;i++){
 g.save();g.translate(x+random()*r*2,y+random()*r*.4);g.scale(1,.29);glow(0,0,r*random()+11,'#ffedd554');g.restore()}
 }
 glow(650,467,540,'#ffcc80d8');glow(650,467,197,'#fff6baad')
 oval(650,467,40,40,'#fff6d3')
 // The domes and minarets sit in several layers of atmospheric haze.
 for(let j=0;j<3;j++){
 let k=['#c99779','#b47e66','#946455'][j],b=660+j*48
 for(let i=0;i<120;i++){let x=random()*w;rect(x,b-random()*70,15+random()*58,178,k)}
 for(let a of [530+j*171,1452-j*163]){
 for(let u of sides){
 let x=a+u*105
 path(k,[[x-18,b+10],[x-8,b-180],[x+8,b-180],[x+18,b+10]])
 for(let y of [b-87,b-131,b-177]){rect(x-16,y,32,7,k);rect(x-15,y,30,2,'#f4bf86')}
 oval(x,b-188,10,12,k);rect(x-1,b-215,2,20,k)}
 for(let t of [-1,1,0]){
 let x=a+t*57,y=b-76+Math.abs(t)*22,r=t?31:44
 oval(x,y,r,r*.9,k);rect(x-r,y,2*r,95,k);rect(x-1,y-r-19,3,32,k);oval(x,y-r-3,5,6,k)
 for(let i=-1;i<2;i++){rect(x+i*r*.57-5,y+17,10,25,'#39244433');oval(x+i*r*.57,y+17,5,6,'#39244433')}
 }}
 }
 grain(w,h,6)})
}
function makeMaterials(){
 railAssets();roadAssets();environmentAssets()
}
