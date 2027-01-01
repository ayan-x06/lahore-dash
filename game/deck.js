// A board in rider space. The tip points down the track (negative Z).
const skateState={age:0,air:0,landing:0,trick:false,wasUp:false,bank:0}
function resetDeck(){
 Object.assign(skateState,{age:0,air:0,landing:0,trick:false,wasUp:false,bank:0})
}
function rideStep(dt){
 const r=skateState
 if(board<=0||fly()){resetDeck();return}
 r.age+=dt
 r.landing=Math.max(0,r.landing-dt)
 r.bank+=(turn-r.bank)*(1-Math.exp(-dt*10))
 let airborne=alt-ground>.032
 if(airborne)r.air+=dt
 if(r.wasUp&&!airborne){
  r.landing=.29
  effect('landing',.52)
  if(r.trick&&r.air>.56)quip('flip')
  r.trick=false;r.air=0
 }
 r.wasUp=airborne
}
function easeDeck(t){t=clamp(t);return t*t*(3-2*t)}
function deckPose(){
 const r=skateState
 let air=r.trick?clamp(r.air/.745):0,arc=Math.sin(air*Math.PI)
 let land=Math.sin(Math.PI*r.landing/.29)
 let mount=easeDeck(r.age/.28),exit=easeDeck(board/.32)
 let stance=Math.min(mount,exit),spring=Math.sin(stance*Math.PI)
 let deploy=Math.min(easeDeck(r.age/.20),easeDeck(board/.22))
 let coast=(1-deploy)*(mount<exit?1:-1)
 let angle=.83-.38*r.bank+.08*Math.sin(anim*3.1)+.22*arc
 let roll=-.25*r.bank+2*Math.PI*easeDeck((air-.14)/.64)
 let slope=0
 for(let o of items)if(o.ramp&&Math.abs(x-o.l)<.49&&ground>.01&&d>=o.z-12&&d<o.z){
  slope=easeDeck(Math.min(d-o.z+12,o.z-d)/1.3)
 }
 let pitch=-.24*slope*(1-arc)-.31*spring-.32*Math.sin(air*6.283)*arc
 return {angle,roll,pitch,arc,land,deploy,spring,stance,coast,bank:r.bank,drop:arc*.23,
  height:.264+.065*spring-.02*land,bend:.12+.16*land+.19*arc+.088*Math.abs(r.bank)+.05*Math.sin(3.8*anim)}
}
function drawDeck(pose){
 const {angle,roll,pitch,height,drop,coast}=pose
 const ca=Math.cos(angle),sa=Math.sin(angle),cr=Math.cos(roll),sr=Math.sin(roll),cp=Math.cos(pitch),sp=Math.sin(pitch)
 // Rotate around the long axis for a kickflip. Wheels, graphics and deck share it.
 function pt(x,y,z,f=1){
  let ry=y*cr-z*sr,rz=y*sr+z*cr,rx=x*cp-ry*sp
  let h=height-drop+x*sp+ry*cp-.036
  let u=rx*ca-rz*sa +coast*.53,v=rx*sa+rz*ca +coast*.54
  return [174+u*114,336-(h-v*.31)*114,v+h*.31,f,192+222*x,60+213*z]
 }
 function tri(a,b,c,color){
  let winding=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
  if(winding>0)triangle(a,b,c,color);else triangle(a,c,b,color)
 }
 function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
 function lip(x){return .136*Math.pow(clamp((Math.abs(x)-.49)/.35),1.55)}
 function top(x,z){return lip(x)+.036+.026*(z/.251)**2}
 const shape=outline(chosen),artwork=deckPrint(chosen).rgb
 const rim=[colorInt(chosen.bg),colorInt(chosen.a),colorInt(chosen.c),colorInt(chosen.a),colorInt(chosen.b)]
 for(let j=1;j<shape.length;j++){
  let [x,w]=shape[j-1],[u,r]=shape[j]
  for(let side of [-1,1]){
   let a=w*side,b=r*side
   quad(pt(x,top(x,0),0,.8),pt(u,top(u,0),0,.85),pt(u,top(u,b),b,1.22),pt(x,top(x,a),a,.95),artwork)
   quad(pt(x,top(x,0)-.088,0),pt(u,top(u,0)-.088,0),pt(u,top(u,b)-.088,b),pt(x,top(x,a)-.088,a),artwork)
   for(let i=0;i<5;i++){
    let y=top(x,a)-.018*i,t=top(u,b)-.018*i
    quad(pt(x,y,a),pt(x,y-.019,a),pt(u,t-.019,b),pt(u,t,b),rim[i])
   }
   let e=a*.8,h=b*.8
   quad(pt(x,top(x,a)+.005,a),pt(x,top(x,e)+.005,e),pt(u,top(u,h)+.005,h),pt(u,top(u,b)+.005,b),rim[1])
  }
 }
 // Axles and wheels, with independent rolling hub markers.
 for(let u of [-.47,.47]){
  function cylinder(z1,z2,r,color,k=12){
   function v(z,i){let t=i*2*Math.PI/k;return pt(u+Math.cos(t)*r,-.127+Math.sin(t)*r,z,.84+.28*Math.sin(t)-.12*Math.cos(t))}
   for(let i=0;i<k;i++){
    quad(v(z1,i),v(z1,i+1),v(z2,i+1),v(z2,i),color)
    tri(pt(u,-.127,z2),v(z2,i),v(z2,i+1),color)
   }
  }
  for(let t of [-1,1]){
   quad(pt(u-.085,-.043,t*.09),pt(u+.085,-.043,t*.09),pt(u+.045,-.14,t*.075),pt(u-.045,-.14,t*.075),0xa0b7c9)
   cylinder(0,t*.22,.036,0x8799aa,7)
   cylinder(t*.124,t*.243,.105,rim[1],16)
   cylinder(t*.244,t*.249,.081,rim[4])
   cylinder(t*.25,t*.255,.062,rim[0])
   cylinder(t*.256,t*.264,.031,0xe1ecf1,6)
   let rot=d*9.55
   for(let i=0;i<3;i++){
    let q=rot+i*2.094,z=t*.252
    tri(pt(u+Math.cos(q)*.069,-.127+Math.sin(q)*.069,z),pt(u+Math.cos(q+.37)*.069,-.127+Math.sin(q+.37)*.069,z),pt(u+Math.cos(q)*.101,-.127+Math.sin(q)*.101,z),0xffef92)
   }
  }
 }
}
