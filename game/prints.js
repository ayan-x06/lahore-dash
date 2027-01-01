// Deck prints are painted once, then mapped to both faces of the 3D deck.
const prints=new Map()
const deckSides=[
 [3,14,21,25,25,24,25,25,21,14,3],
 [10,17,23,26,25,23,24,24,21,11,4],
 [1,7,14,21,24,25,24,20,15,8,1],
 [16,22,23,24,25,25,25,24,23,22,16],
 [3,13,18,24,26,21,26,24,18,13,3],
 [9,21,25,26,24,23,26,27,26,19,9]
]
function outline(q){
 return [-.86,-.84,-.79,-.68,-.50,0,.50,.68,.79,.84,.86].map((x,i)=>[x,deckSides[q.profile][i]/100])
}
function deckPrint(q){
 if(prints.has(q.i))return prints.get(q.i)
 const sheet=document.createElement('canvas');sheet.width=384;sheet.height=120
 const t=sheet.getContext('2d',{willReadFrequently:true})
 const {bg,a,b,c,i}=q,ivory='#fff4cd'
 const rect=(x,y,w,h,k)=>{t.fillStyle=k;t.fillRect(x,y,w,h)}
 const disc=(x,y,r,k)=>{t.beginPath();t.arc(x,y,r,0,Math.PI*2);t.fillStyle=k;t.fill()}
 const poly=(k,...pts)=>{t.fillStyle=k;t.beginPath();for(let j=0;j<pts.length;j+=2)t.lineTo(pts[j],pts[j+1]);t.closePath();t.fill()}
 const line=(k,w,...pts)=>{t.beginPath();for(let j=0;j<pts.length;j+=2)t.lineTo(pts[j],pts[j+1]);t.lineWidth=w;t.strokeStyle=k;t.stroke()}
 const star=(x,y,n,o,h,k,phase=-Math.PI/2)=>{
  let pts=[];for(let j=0;j<2*n;j++){let u=j*Math.PI/n+phase,r=j%2?h:o;pts.push(x+r*Math.cos(u),y+r*Math.sin(u))}
  poly(k,...pts)
 }
 const flower=(x,y,r)=>{
  star(x,y,12,r,r*.76,a);star(x,y,10,r*.79,r*.36,b)
  star(x,y,8,r*.49,r*.29,c);disc(x,y,r*.18,ivory)
 }
 const moon=(x,y,r)=>{disc(x,y,r,a);disc(x+r*.39,y-r*.24,r*.9,bg);star(x+r*.53,y-r*.15,5,r*.36,r*.16,a)}
 const wave=(x,y,scale,k)=>{t.save();t.translate(x,y);t.scale(scale,scale);t.fillStyle=k;t.fill(new Path2D('M0 36 Q26 33 46 2 Q72 -32 101 1 Q71 -11 72 11 Q77 32 118 32 L118 45 L0 45Z'));t.restore()}
 const letters=(v,x,y,z,k)=>{t.fillStyle=k;t.font='1000 italic '+z+'px Arial';t.textAlign='center';t.fillText(v,x,y)}
 rect(0,0,384,120,bg)
 switch(i){
 case 0: for(let x of [48,192,336])flower(x,60,x===192?42:32);for(let y of [19,97])rect(69,y,246,4,a);break
 case 1:rect(0,0,67,120,a);moon(192,60,42);for(let x of [300,339])star(x,60,5,18,8,c);break
 case 2:for(let j=0;j<5;j++){let x=30+j*73,y=50+j%2*13;line(ivory,2,x-42,107,x,y);poly(j%2?c:a,x-32,y,x,y-39,x+32,y,x,y+36);poly(b,x-32,y,x,y-39,x,y+35);line(ivory,2,x,y-39,x,y+35)}break
 case 3:for(let j=0;j<4;j++){wave(-18+j*108,54,1.12,b);wave(-9+j*108,68,.93,a);wave(10+j*108,90,.8,c)}break
 case 4:disc(263,50,36,c);for(let x of [20,85,184,271,355]){let h=x===184?7:40;poly(b,x-75,112,x,h,x+79,112);poly(a,x-75,112,x,h,x-13,66,x-28,65);poly(a,x-33,h+36,x,h,x+41,h+41,x,h+25)}break
 case 5:for(let x=0;x<425;x+=48)for(let y of [11,59,107]){star(x,y,4,30,19,b);star(x,y,8,20,10,a);star(x,y,4,13,5,c);disc(x,y,4,bg)}break
 case 6:for(let x of [38,116,192,268,344]){t.save();t.translate(x,63);t.rotate(-.47);t.fillStyle=b;t.beginPath();t.ellipse(0,0,24,38,0,0,6.29);t.fill();disc(-1,-8,23,a);poly(c,0,-30,35,-38,17,-21);t.restore()}break
 case 7:disc(192,65,51,b);for(let x=0;x<384;x+=17)rect(x,56+Math.cos(x)*24,18,93,c);poly(a,143,106,177,83,186,26,192,4,198,26,207,83,241,106);for(let j=0;j<3;j++)rect(179,33+j*12,26,3,bg);break
 case 8:for(let x=13;x<392;x+=51){poly(a,x-28,0,x+26,0,x,109);disc(x,54,24,b);disc(x,57,18,c);disc(x,61,11,bg);disc(x-4,57,4,ivory)}break
 case 9:for(let x of [54,192,330]){disc(x+24,69,20,a);disc(x+24,69,11,bg);rect(x-27,48,53,31,c);disc(x,74,26,c);rect(x-36,96,75,5,a);for(let j=-1;j<2;j++)line(a,4,x+12*j,41,x+12*j-5,31,x+12*j+3,16)}break
 case 10:for(let x of [34,192,350]){disc(x,61,37,b);for(let n of [-4,4])line(a,3,x-28+n,39,x+25+n,87)}for(let x of [80,290])for(let j=0;j<3;j++)rect(x+9*j,33,4,59,c);break
 case 11:for(let x of [85,192,299]){disc(x,56,35,b);poly(b,x-35,57,x,8,x+35,57);rect(x-43,60,86,52,c);disc(x,84,15,bg);rect(x-15,84,30,28,bg)}for(let x of [32,139,245,352]){rect(x-7,29,14,85,a);star(x,31,4,16,10,b)}break
 case 12:for(let x of [87,263]){rect(x-49,44,120,43,c);rect(x-50,34,95,18,b);rect(x-37,51,51,22,bg);poly(a,x+33,34,x+55,34,x+78,88,x+38,88);for(let u of [-29,51]){disc(x+u,89,17,b);disc(x+u,89,8,bg)}}break
 case 13:for(let x=0;x<422;x+=62)for(let y of [0,60,120]){star(x,y,8,33,24,a);star(x,y,8,24,14,b);star(x,y,8,14,6,bg);disc(x,y,4,c)}break
 case 14:disc(192,55,45,a);for(let j=0;j<5;j++)rect(135,55+j*8,115,3,bg);for(let j=0;j<3;j++){t.fillStyle=[b,c,bg][j];t.beginPath();t.moveTo(0,60+j*16);t.bezierCurveTo(108,j*40,205,135,384,44+j*25);t.lineTo(384,120);t.lineTo(0,120);t.fill()}break
 case 15:for(let j=0;j<40;j++){let x=(j*89)%381,y=(j*j*23)%119;disc(x,y,13,a);disc(x+3,y-2,9,b);disc(x,y+7,4,bg)}for(let x of [153,225]){poly(a,x-32,40,x+31,58,x+6,81,x-14,77);disc(x,62,13,c);disc(x,60,6,a)}break
 case 16:for(let x of [0,90,180,270])wave(x,83,.97,a);for(let x of [82,264]){t.save();t.translate(x,54);t.fillStyle=b;t.fill(new Path2D('M-61 17 Q-23 -13 -16 -20 L-13 -40 L-1 -27 Q27 -35 52 -11 L73 -6 L54 -4 Q23 -11 9 4 L0 17 L-7 4 L-48 21 L-74 40 L-69 21 L-92 10Z'));t.restore()}break
 case 17:for(let x=0;x<415;x+=56)for(let y of [4,60,116])for(let j=0;j<4;j++){t.save();t.translate(x,y);t.rotate(Math.PI*.5*j);poly(j%2?a:b,0,0,6,-16,0,-32,-6,-16);rect(-3,-3,6,6,c);t.restore()}break
 case 18:for(let j=0;j<2;j++)rect(0,31+j*45,384,8,a);rect(134,16,116,87,bg);letters('PR',192,81,66,c);for(let x of [44,340]){disc(x,60,20,b);disc(x,60,9,a)}break
 case 19:for(let x=-22;x<400;x+=36){let k=x%5,y=9+k*7;poly(a,x-17,120,x-16,y+17,x,y,x+16,y+17,x+17,120);poly(b,x,120,x,y,x+16,y+17,x+17,120);poly(c,x-16,y+17,x,y,x+16,y+17)}break
 case 20:for(let j=0;j<5;j++){let x=38+j*77;star(x,60,4,50,25,a);star(x,60,4,38,19,b);star(x,60,4,22,9,c);disc(x,60,6,bg)}break
 case 21:for(let j of [-1,1])for(let k=0;k<4;k++)poly(k%2?c:a,192+j*10,52+k*11,192+j*(175-k*24),14+k*22,192+j*(137-k*22),39+k*18,192+j*10,62+k*12);star(192,55,5,41,18,b);break
 case 22:for(let x=27;x<405;x+=80){disc(x,60,37,a);disc(x,60,31,x%3?c:b);for(let j=0;j<8;j++)line(ivory,2,x,60,x+30*Math.cos(j*.7854),60+30*Math.sin(j*.7854))}break
 case 23:for(let x=10;x<428;x+=73){poly(b,x,5,x-41,72,x-7,72,x-26,116,x+36,45,x+10,45,x+34,5);poly(a,x+5,5,x-25,65,x,65,x-15,111,x+27,52,x,52,x+26,5)}break
 case 24:for(let x of [31,187,343]){poly(b,x-40,80,x+54,80,x+29,102,x-22,102);poly(a,x-36,72,x,10,x,72);poly(c,x+6,19,x+33,72,x+6,72)}for(let k=0;k<4;k++)wave(105*k,97,.77,c);break
 case 25:for(let x=5;x<400;x+=77)for(let j=0;j<3;j++){t.save();t.translate(x+j*6,58);t.scale(1-j*.28,1-j*.29);t.fillStyle=[b,c,a][j];t.fill(new Path2D('M-29 42 Q-52 -8 31 -51 L13 -17 L50 -31 Q2 15 30 41 Z'));t.restore()}break
 case 26:for(let x of [38,116,192,268,346]){for(let j=-2;j<=2;j++){t.save();t.translate(x,88);t.rotate(j*.54);poly(j%2?b:a,-13,-39,0,-69,13,-39,0,0);t.restore()}disc(x,83,10,c)}break
 case 27:for(let x=0;x<400;x+=29)for(let y=0;y<121;y+=29)if((x+y)%2===0)rect(x,y,29,29,a);rect(0,32,384,55,b);rect(0,36,384,47,bg);letters('LHR  01',192,78,48,c);break
 case 28:for(let x=0;x<434;x+=62){line(a,6,x-20,119,x+16,3);poly(a,x,59,x+31,30,x+19,57);disc(x-3,55,19,b);star(x-3,55,6,20,10,c);disc(x-3,55,6,b)}break
 case 29:for(let j=0;j<23;j++)star(j*67%380,j*j*21%110,4,6,2,c);disc(192,60,43,b);disc(179,49,14,'#9258bb');t.beginPath();t.ellipse(192,60,81,13,-.32,0,6.284);t.strokeStyle=a;t.lineWidth=7;t.stroke();break
 case 30:for(let x of [45,340])flower(x,60,41);star(192,60,12,56,33,b);poly(a,144,38,175,60,192,16,209,60,240,38,225,87,159,87);rect(159,91,66,6,c);star(192,67,5,14,6,bg);break
 }
 for(let y of [7,110])rect(0,y,384,3,a)
 for(let x of [76,99,285,308])for(let z of [35,85]){disc(x,z,5,'#191627');disc(x-1,z-1,2.7,'#dad8c9')}
 let rgb=t.getImageData(0,0,384,120).data,out={sheet,rgb}
 prints.set(i,out);return out
}
