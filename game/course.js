// Distances are metres. Lay out the course by distance so short frames never skip rows.
const courses=['Old City','Anarkali','Rail Junction','Badami Bagh','Ring Road','Lahore Express']
const sections=[0,220,480,850,1300,1900]
function stageAt(m){
 let i=0;while(i+1<sections.length&&m>=sections[i+1])i++
 return i
}
function speedAt(m){return 11+16*(1-Math.exp(-m/1030))}
let patternOffset=0,patternDir=1
let guide=0,blockIndex=0,jetAt=503,stage=0,stageTime=0,paceStamp=''
function resetCourse(){
 guide=blockIndex=stage=0;jetAt=503;stageTime=0;paceStamp=''
}
function updatePace(dt){
 const v=stageAt(d)
 if(v!==stage){stage=v;stageTime=1.7}
 else stageTime=Math.max(stageTime-dt,0)
 const key=stage+'-'+Math.round(speedAt(d)*3.6)
 if(key!==paceStamp){
  paceStamp=key
  $('pace').textContent='LV '+(stage+1)+'  ·  '+Math.round(speedAt(d)*3.6)+' km/h'
 }
}
function spawn(){
 if(serial<3){intro();return}
 const m=next,progress=clamp((m-220)/1680),tier=stageAt(m)
 const nth=blockIndex++
 const pick=arr=>arr[Math.floor(Math.random()*arr.length)]
 // Advance at most one lane and signal the next line with coins.
 const last=guide
 guide=pick([-1,0,1].filter(k=>Math.abs(k-last)<2))
 const lane=guide
 let sides=[-1,0,1].filter(k=>k!==lane)
 if(Math.random()>.5)sides.reverse()
 const [left,right]=sides
 const coin=(l,z,y=0,props={})=>item('coin',l,z,{y,...props})
 function oncoming(l,z,reach=15){
  // Reserve room behind the train for the next barrier.
  item('train',l,z+reach,{moving:true,target:z,reach})

 }
 function row(z,l,kind){
  item(kind,l,z)
  for(let k=-2;k<=2;k++)coin(l,z+k*2.45,kind==='jump'?1.52*Math.cos(k*.7):0)
 }
 function ramp(l,z,type){
  const o=item(type,l,z,{ramp:true})
  for(let k=-12;k<=o.len;k+=3)coin(l,z+k,k<0?o.h*(k+12)/12:o.h,{roof:k>=0})
  return z+o.len
 }
 function blockers(z,extra=false,single=false,reach=15){
  if(tier>=2||nth%2===0)oncoming(left,z,reach)
  else item('car',left,z)
  if(single)return
  if(tier>=3&&nth%3===0)oncoming(right,z,reach)
  else if(tier>=2||extra)item(extra?'truck':(tier>=4?'train':'car'),right,z+1)
 }
 const gap=31-13*progress
 // Lead the runner into each pattern early enough to change lanes.
 for(let t of [11,8])coin(lane,m-t)
 if(nth%8===0){
  patternDir=Math.random()<.5?-1:1
  patternOffset=nth?Math.floor(Math.random()*8):0
 }
 let end=m
 if(m>=jetAt){
  const length=82-15*progress
  item('jet',lane,m,{end:m+length})
  for(let k=1;k*3.6<length-1;k++)coin(lane,m+k*3.6,Math.min(7,k*3.8),{sky:true})
  for(let k=0;k<(tier>=3?3:2);k++){
   let z=m+12+k*19
   item(k===1?'truck':'train',k===1?left:lane,z)
   item(k===1?'slide':'jump',right,z+3)
   item(k===1?'jump':'car',k===1?lane:left,z)
  }
  jetAt=m+380+Math.random()*90;next=m+length+26;return
 }
 if(nth%5===2)item('magnet',lane,m-4)
 let pattern=(patternOffset+patternDir*(nth%8)+8)%8
 if(pattern===0||pattern===3||pattern===6){
  // At higher levels the two outside lanes can both carry traffic.
  end=ramp(lane,m+12,pattern===3&&tier<4?'truck':'train')
  blockers(m+10,false,tier>=2&&pattern===3,tier>=3&&pattern!==3?9:15)
  if(tier>=3&&pattern!==3){
   // A short gap and an elevated arc mark the roof-to-roof leap.
   let gapSize=tier>=5?8:6
   let b=item('train',lane,end+gapSize,{bridge:true})
   for(let k=0;k<gapSize;k+=2.5)coin(lane,end+k,3.86+Math.sin(Math.PI*k/gapSize)*1.47)
   for(let k=1;k<=16;k+=3)coin(lane,b.z+k,3.86,{roof:true})
   item('jump',left,b.z+2);if(tier>=4)oncoming(right,b.z+4)
   end=b.z+16
  }
  if(tier>=2&&pattern===3)ramp(right,m+12,tier===5?'train':'truck')
  next=end+Math.max(gap,24)
 }else if(pattern===2||pattern===5){
  // The open line bends around pairs of oncoming trains.
  oncoming(left,m,tier>=4?9:15)
  if(tier>=2)oncoming(right,m,tier>=3?9:15)
  else item('truck',right,m)
  for(let j=0;j<6;j++)coin(lane,m+j*2.5)
  if(tier>=3){
   row(m+15,lane,pattern===2?'slide':'jump')
   item('jump',right,m+26)
   if(tier>=4)item('slide',left,m+26)
  }
  next=m+12+Math.max(gap,tier>=3?27:0)
 }else{
  const kind=pattern===4?'slide':'jump'
  row(m,lane,kind)
  blockers(m,pattern===7,false,tier>=2?14-7*progress:15)
  // Jump/duck sequences are spaced at least one jump apart at full speed.
  if(tier>=2){
   const step=31-7*progress
   row(m+step,lane,kind==='slide'?'jump':'slide')
   if(tier>=3)oncoming(left,m+step,Math.min(15,gap-11))
   if(tier>=4)item('jump',right,m+step)
   end=m+step
   if(tier>=5&&pattern!==4){
    end+=step;row(end,lane,kind);oncoming(right,end,7);item('slide',left,end)
   }
  }
  next=end+gap+6
 }
}
