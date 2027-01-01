// Articulated character, rendered in a small local depth buffer with per-vertex lighting.
const actor=document.createElement('canvas'),aw=348,ah=444
actor.width=aw;actor.height=ah
const ac=actor.getContext('2d'),pixels=ac.createImageData(aw,ah),rgba=pixels.data,depths=new Float32Array(aw*ah)
function triangle(a,b,c,color){
let dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],det=dx*ey-dy*ex
if(det<.001)return
let left=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),right=Math.min(aw-1,Math.ceil(Math.max(a[0],b[0],c[0]))),bottom=Math.min(ah-1,Math.ceil(Math.max(a[1],b[1],c[1])))
const texture=color instanceof Uint8ClampedArray?color:null
let R=texture?0:color>>16,G=texture?0:color>>8&255,D=texture?0:color&255
for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])));y<=bottom;y++){
let u=((left-a[0])*ey-(y-a[1])*ex)/det,v=((y-a[1])*dx-(left-a[0])*dy)/det
for(let i=left;i<=right;i++,u+=ey/det,v-=dy/det){
if(u<-.001||v<-.001||u+v>1.001)continue
let w=1-u-v,id=y*aw+i,z=a[2]*w+b[2]*u+c[2]*v
if(z<=depths[id])continue
depths[id]=z
let f=a[3]*w+b[3]*u+c[3]*v,light=Math.max(0,f-.9)*2,shine=65*light*light*light,q=id*4
if(texture){
 const tx=clamp((a[4]*w+b[4]*u+c[4]*v)|0,0,383),ty=clamp((a[5]*w+b[5]*u+c[5]*v)|0,0,119),k=(tx+ty*384)*4
 R=texture[k];G=texture[k+1];D=texture[k+2]
}
rgba[q]=R*f+shine;rgba[q+1]=G*f+shine;rgba[q+2]=D*(.8*f+.2)+shine+6;rgba[q+3]=255
}}}
function model(a,b,z,cop=false){
depths.fill(-1e4);rgba.fill(0)
let air=!cop&&fly(),skate=!cop&&board>0&&!air,run=!air,flight=cop?0:clamp((alt-ground)*1.9),cycle=phase+(cop?1.6:0)
let stride=run?Math.sin(cycle)*(1-flight)+flight*.7:0
let lean=turn*.32,cy=Math.cos(lean),sy=Math.sin(lean),roll=stride*.048+turn*.13
let bob=run?.045*(1-Math.cos(cycle*2))*(1-flight):.015*Math.sin(phase*.5)
let ride=skate?deckPose():null
const stance=ride?.stance||0,rideMix=(a,b)=>a+(b-a)*stance
const rideVec=(a,b)=>a.map((v,i)=>rideMix(v,b[i]))
let lift=skate?ride.height*stance+.18*ride.spring:0,fold=cop||air?0:duck*duck*(3-2*duck)*(1-stance)
if(skate){
 lean=rideMix(lean,ride.angle*.68)
 bob=rideMix(bob,-ride.bend-duck*.365)
 roll=rideMix(roll,.08+ride.bank*.33+.05*Math.sin(3.1*anim))
 drawDeck(ride)
 if(ride.deploy<1){
  for(let i=3+4*aw*210;i<rgba.length;i+=4)rgba[i]*=ride.deploy
  if(stance<.58)depths.fill(-1e4)
 }
}
bob*=1-fold;roll*=1-fold
lean=lean*(1-fold)-.99*fold;cy=Math.cos(lean);sy=Math.sin(lean)
let bow=fold*.94+(skate?stance*(-.21-.19*ride.arc-.75*duck):0)
let torso=false,ct=Math.cos(bow),st=Math.sin(bow),hipY=.79+bob-.51*fold
function pivot(y,z){let h=y-.79-bob;return [hipY+h*ct-z*st,h*st+z*ct]}
function pose(point,target){return point.map((v,i)=>v+(target[i]-v)*fold)}
const snow=cop?0xc4a777:colorInt(hero.cloth),white2=cop?0xab925f:colorInt(shade(hero.cloth,.89)),vest=cop?0x1c3550:colorInt(hero.coat),trim=cop?0x1e2333:colorInt(shade(hero.coat,.63)),skin=cop?0xdb854d:colorInt(hero.skin),hair=cop?0x2a1922:colorInt(hero.hair),brass=cop?0xffbf36:colorInt(hero.accent)
function vertex(x,y,z,nx,ny,nz){
if(torso&&bow){[y,z]=pivot(y,z);[ny,nz]=[ny*ct-nz*st,ny*st+nz*ct]}
let uu=x*cy-z*sy+(y-.7)*roll,vv=y,zz=z*cy+x*sy
let f=.63+.57*Math.max(0,-nx*.57+ny*.72+nz*.42)+.12*ny+.1*Math.max(0,-nz)+.21*Math.pow(Math.max(0,-nx),4)
return [174+uu*114,336-114*(vv+lift-zz*.31),zz+(vv+lift)*.31,f]}
// Rings follow the local long axis of each garment or limb.
function body(x,y,z,rows,col,rx=0,rz=0,k=15){
if(lightRender&&k>=10)k=Math.max(8,Math.round(k*(cop?.68:.84)))
let cs=Math.cos(rx),sn=Math.sin(rx),cr=Math.cos(rz),sr=Math.sin(rz),prev
for(let m=0;m<rows.length;m++){
let [h,r,t]=rows[m],lo=rows[Math.max(0,m-1)],hi=rows[Math.min(rows.length-1,m+1)]
let slope=Math.atan2(lo[1]-hi[1],hi[0]-lo[0]),nc=Math.cos(slope),ns=Math.sin(slope),ring=[]
for(let i=0;i<k;i++){
let u=Math.cos(i*6.2831853/k),v=Math.sin(i*6.2831853/k),xx=r*u,yy=h*cs-t*v*sn,zz=h*sn+t*v*cs
let nx=nc*u,ny=ns*cs-nc*v*sn,nz=ns*sn+nc*v*cs
ring.push(vertex(x+xx*cr-yy*sr,y+xx*sr+yy*cr,z+zz,nx*cr-ny*sr,nx*sr+ny*cr,nz))}
if(prev)for(let i=0;i<k;i++){let j=(i+1)%k;triangle(prev[i],prev[j],ring[i],col);triangle(prev[j],ring[j],ring[i],col)}
prev=ring}}
function ball(x,y,z,w,h,t,col,r=0,k=12,rz=0){
let rows=[];for(let i=0;i<=7;i++){let a=Math.PI*i/7;rows.push([-Math.cos(a)*h,w*Math.sin(a),t*Math.sin(a)])}body(x,y,z,rows,col,r,rz,k)}
function limb(start,end,w,t,col){
let [x,y,z]=start,dx=end[0]-x,dy=end[1]-y,dz=end[2]-z,h=Math.hypot(dx,dy,dz)
body(x,y,z,[[-w*.65,0,0],[0,w,w],[h*.48,w*1.04,w],[h,t,t],[h+t*.71,0,0]],col,Math.atan2(dz,Math.hypot(dx,dy)),Math.atan2(-dx,dy),10)}
for(let u of sides){
let swing=stride*u,reach=run?Math.cos(cycle)*u*(1-flight):0
let hip=[u*.14,.79+bob,0],knee=[u*.17,.47+bob+Math.max(0,swing)*.16,-.055-swing*.255]
let heelLift=run?.31*Math.pow((1-reach)*.5,2)*(1-flight)+.19*flight*(1-u*.6):air?.13:0
let foot=[u*.156,.092+heelLift,.07-swing*.36+heelLift*.66]
hip[1]=hipY
knee=pose(knee,u===1?[.19,.23,-.39]:[-.21,.51,-.3])
foot=pose(foot,u===1?[.19,.15,-.8]:[-.27,.13,-.49])
if(skate){
 let offset=ride.angle-lean,spread=.407+.05*ride.arc
 let y=.108+u*(spread*Math.sin(ride.pitch)-.047*ride.bank)+ride.arc*(.091-u*.065)
 let shift=-(y-.7)*roll
 foot=rideVec(foot,[u*spread*Math.cos(offset)+shift*cy,y,u*spread*Math.sin(offset)+.04-shift*sy])
 knee=rideVec(knee,[u*(.27+.08*ride.arc)-.045*ride.bank,(hipY+y)*.5+.033+ride.arc*.09,-.17+u*.065-ride.bend*.49-duck*.1])
}
limb(hip,knee,.156,.145,snow);limb(knee,foot,.143,.085,snow)
let pitch=heelLift*1.95*(1-fold)*(1-stance)-fold*.42
ball(foot[0],foot[1],foot[2]-.045,.114,.093,.198,0x743e28,-pitch)
ball(foot[0],foot[1]-.047,foot[2]-.025,.116,.046,.195,0x321e22,-pitch)
let arm=air?.74:.45,shoulder=[u*.275,1.37+bob,-swing*.077],elbow=[u*arm,1.11+bob+(air?.14:.09*swing*swing),swing*.34],hand=[u*(air?.91:.37),1.06+bob+(air?.32:-swing*.17),swing*.4-.26]
shoulder=[u*.275,...pivot(1.37+bob,-swing*.077*(1-fold)*(1-stance))]
elbow=pose(elbow,u===1?[.45,.39,.65]:[-.47,.59,.19])
hand=pose(hand,u===1?[.52,.105,.71]:[-.57,.71,-.12])
if(skate){
 let reach=.6+ride.arc*.15+Math.abs(ride.bank)*.1
 let swing=u*(.17+.13*Math.sin(anim*3.1)+.19*ride.bank)
 elbow=rideVec(elbow,[u*reach*.78,shoulder[1]-.18+swing*.58,shoulder[2]+u*.14])
 hand=rideVec(hand,[u*reach,shoulder[1]-.41+swing+ride.arc*.22+duck*.22,shoulder[2]+u*.18-.15])
}
limb(shoulder,elbow,.125,.109,snow);limb(elbow,hand,.107,.081,white2);ball(...hand,.092,.112,.085,skin)
}
torso=true
if(cop)ball(0,.83+bob,0,.308,.2,.22,snow);else if(['jersey','racer','race','music','pack','shades','puffer','courier','aviator','safety'].includes(hero.kind))ball(0,.83+bob,0,.307,.196,.219,snow)
else body(0,.8+bob,0,[[-.246,.34,.253],[-.221,.351,.256],[.07,.302,.203],[.25,.27,.18]],snow,-.08)
body(0,.9+bob,0,[[0,.296,.21],[.043,.31,.227],[.26,.28,.193],[.45,.333,.207],[.54,.294,.188],[.601,.15,.142]],vest,-.103)
body(0,.9+bob,0,[[.015,.312,.227],[.033,.312,.228]],trim)
if(!cop){
 body(0,.907+bob,0,[[.018,.315,.231],[.029,.315,.231]],brass)
 body(0,1.453+bob,-.048,[[0,.206,.171],[.058,.171,.152]],trim)
 body(0,1.501+bob,-.048,[[0,.177,.156],[.011,.176,.155]],brass)
}else{
 for(let u of sides){ball(u*.227,1.46+bob,-.036,.11,.035,.101,0x131b35);ball(u*.216,1.483+bob,-.021,.065,.023,.065,brass)}}
if(!cop)ball(0,1.041+bob,.204,.269,.024,.035,trim);ball(0,1.041+bob,.24,.04,.034,.009,brass)
ball(0,1.54+bob,-.067,.146,.16,.145,skin)
let head=1.827+bob*.76
for(let u of sides)ball(u*.302,head-.07,-.045,.085,.113,.059,skin)
ball(0,head,-.055,.33,.373,.308,skin)
ball(0,head+.072,-.044,.379,cop?.263:.371,.353,hair,.03,20)
if(cop){body(0,head,0,[[.02,.386,.35],[.08,.392,.363],[.085,.46,.435],[.25,.458,.435],[.36,.399,.389],[.432,.25,.25],[.47,0,0]],0x253d58,0,0,20);ball(0,head+.047,.35,.082,.02,.019,brass)}else runnerWear(hero,head,bob,body,ball,limb,air)
ac.putImageData(pixels,0,0)
face(a,b,z,()=>{
if(cop)g.scale(.86,.86);if(skate){
 let intensity=Math.max(ride.land,Math.abs(ride.bank),ride.spring)
 if(intensity>.08&&!skateState.wasUp){
 g.save();g.globalAlpha=intensity
 for(let i=0;i<14;i++){
 let t=(anim*3+i*.414)%1,u=i%2?1:-1,r=u*.36+.16+t*(.33*u-ride.bank*.45),v=u*.095+.04+t*.34
 line(i%3?'#ffd669':'#fffde6',.022*(1-t),r,v,r+.12*(u-ride.bank),v+.09)
 }g.restore()}
}
if(fold>.1){
g.save();g.globalAlpha=fold*.68
for(let i=0;i<10;i++){
let t=(anim*3.7+i*.27)%1,u=i%2?1:-1,px=u*(.39+t*.29)+.13,py=.05+t*.43
line(i%3?'#fff0c6':'#ffc16a',.023*(1-t),px,py,px+u*.09,py+.19*(1-t))}
g.restore()}
g.drawImage(actor,-174/114,-336/114,aw/114,ah/114)
let [ey,ez]=pivot(1.19+bob,.17)
g.save();g.translate(roll*.55-ez*sy,-ey-lift+ez*cy*.31);g.rotate(roll);if(skate)g.scale(cy,1-duck*.77)
if(!cop&&!air)g.globalAlpha*=1-fold
if(cop){text("POLICE",0,.015,.115,white)}else if(air){g.scale(.013,.013);pack()}
else if(hero.i===0){g.scale(.01,.01);g.beginPath();g.arc(-3,0,9,-1.16,1.93,true);g.arc(1,-3,8,1.79,-1.58);g.fillStyle='#fff9df';g.fill();text('★',4,1,9,white)}
else if(!['pack','explorer','glasses','courier','braid','feather','veil','hijab'].includes(hero.kind)&&!['braid','feather','veil','hijab'].includes(hero.head)){
 g.scale(.01,.01);text(hero.mark,0,6,hero.mark.length>1?16:20,hero.accent)
}
g.restore()})
}
