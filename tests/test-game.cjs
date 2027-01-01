const check=require('node:assert/strict')
let qaSeed=5532
Math.random=()=>((qaSeed=Math.imul(1664525,qaSeed)+1013904223>>>0)/4294967296)
for(let guy of runners)for(let key of ['coat','cloth','accent','skin','hair'])check(/^#[a-f0-9]{6}$/.test(guy[key]),guy.name+' '+key)
for(let set of collections)for(let e of set){check(Number.isSafeInteger(e.cost));check(e.name&&e.title)}
installPads()
check.equal(Object.keys(pads).length,111)
check.equal(new Set([...quips,...voices,...memes,...stings].map(e=>e[0])).size,111)
for(let key of Object.keys(pads))check(fs.existsSync('game/sounds/'+key+'.mp3'))
check.equal(quips.length+voices.length+memes.length,53)
check.equal(sets.meme.length,9)
for(let key of Object.keys(cues)){
 packMode='mix';mixTurn=0
 const sequence=Array.from({length:106},()=>chooseReaction(key))
 check.deepEqual(sequence.slice(0,4),['asif','istifa','partner','pichhe'])
 check.equal(sequence.filter(id=>cues[key].includes(id)).length,10)
 for(const id of sequence)check(pads[id]&&(captioned.has(id)||linesById.has(id)))
 packMode='fun';mixTurn=0
 for(let i=0;i<27;i++)check(sets.meme.includes(chooseReaction(key)))
 packMode='politics';mixTurn=0
 for(let i=0;i<24;i++)check([sets.zardari,sets.nawaz,sets.bilawal,cues[key]][i%4].includes(chooseReaction(key)))
}
packMode='mix';mixTurn=0
console.log('111 sounds, 53 spoken clips, 3 reaction modes and event pools OK')
mode='home';start()
const point=(x,y,id=1)=>({pointerId:id,button:0,clientX:x,clientY:y})
c.onpointerdown(point(100,160));c.onpointermove(point(130,160));check.equal(l,1)
c.onpointerup(point(100,120));check.equal(vy,0)
c.onpointerdown(point(100,160));c.onpointermove(point(100,198));check(s>0)
c.onpointerdown(point(100,160));c.onpointercancel(point(100,160));c.onpointerup(point(100,120));check(vy<=0)
onkeydown({key:'A'});check.equal(l,0)
onkeydown({key:'W'});check(vy>0)
onblur();check.equal(mode,'paused')
gameBack();check.equal(mode,'run')
for(let [w,h] of [[3840,2160],[1920,1080],[320,568],[844,390],[390,844],[768,1024]]){
 innerWidth=w;innerHeight=h;devicePixelRatio=3;resize();check(W*H<=1960000);check(Math.abs(W/H-w/h)<.003)
}
for(let z=0;z<64;z++)adjustQuality(.046)
check(lightRender)
for(let z=0;z<300;z++)adjustQuality(.016)
check(!lightRender)
innerWidth=390;innerHeight=844;devicePixelRatio=1;mode='home';resize()
console.log('Keyboard, touch swipes, pause/resume, six viewport sizes and quality scaling OK')
setupStore();ui();$('storeBtn').click()
check.equal($('rack').children.length,21)
check.equal(hero.name,'Abdullah')
$('rack').children[20].click();check($('purchase').disabled);buyGear();check.equal(account.coins,100)
$('rack').children[3].click();buyGear();check.equal(hero.name,'Zara');check.equal(account.coins,40)
openShelf(1);check.equal($('rack').children.length,31)
$('rack').children[3].click();buyGear();check.equal(chosen.name,'Ravi Wave');check.equal(account.coins,0)
$('rack').children[1].click();buyGear();check.equal(account.coins,0);check.equal(chosen.name,'Green Star')
check.deepEqual(JSON.parse(localStorage.dashStore1).using,[3,1])
gameBack();check.equal($('wardrobe').open,false)
console.log('Store, save, purchase and equip OK')
account.coins=20000
for(let k of [0,1]){
 openShelf(k)
 for(let e of collections[k]){
  const oldBalance=account.coins,owned=account.owned[k].includes(e.i)
  $('rack').children[e.i].click();buyGear()
  check.equal(account.coins,oldBalance-(owned?0:e.cost))
  check.equal(account.using[k],e.i)
  buyGear();check.equal(account.coins,oldBalance-(owned?0:e.cost))
 }
}
account.coins=0
console.log('All 52 selections and balances checked')
A=0;F=600;Y=200;C=4;B=7;board=10;skateState.age=.55
for(let b of boards){lightRender=b.i%2===1;chosen=b;hero=runners[b.i%21];model(0,0,B);person(0,0,B,false,hero,true);check(rgba.some(v=>v>0))}
console.log('All characters and boards rendered')
mode='home';start()
while(d<225&&mode==='run'){
 update(1/100)
 if(d>100&&d<100.1)check(roofCoins>=9)
 if(d>130&&d<130.15)check(fly())
}
check.equal(mode,'run');check.equal(n,account.coins);console.log('Intro coins',n,'roof',roofCoins)
for(let m of [230,500,900,1400,2100]){
 items=[];resetCourse();serial=3;next=m;jetAt=m+1000
 let dist=0
 for(let i=0;i<240;i++){next=m;spawn();dist+=next-m}
 console.log('per 1km @'+m,...[o=>o.type==='train',o=>o.moving,o=>o.ramp||o.bridge||o.type==='jump'||o.type==='slide'].map(f=>Math.round(items.filter(f).length*10000/dist)/10))
}
const spawnOrig=spawn
let course=[]
spawn=()=>{
 let pos=next,from=items.length
 spawnOrig()
 if(pos>215){
   course.push({pos,lane:guide,events:items.slice(from).filter(o=>o.l===guide&&(o.type==='jump'||o.type==='slide'||o.bridge))})
 }
}
for(let run=1;run<=20;run++){
 course=[];mode='home';start()
 let active,dt=[.015,.01,.008,.012][run%4]
 while(mode==='run'&&d<5000){
  let speed=speedAt(d)
  if(course.length&&course[0].pos-d<Math.min(9,speed*.38)){
   active=course.shift()
   l=active.lane
  }
  if(active)for(let e of active.events){
    if(e.used||e.z<=d)continue
    let threshold=e.bridge?(e.z>1900?8:6)+speed*.167:speed*(e.type==='slide'?.24:.304)
    if(e.z-d<threshold&&!fly()){
     if(e.type==='slide'){input('ArrowDown');e.used=true}
     else if(alt<=ground+.06&&vy<=0){input('ArrowUp');e.used=true}
    }
  }
  update(dt)
 }
 if(mode!=='run'){console.log({run,d,x,alt,ground,vy,s,active,threats:items.filter(o=>o.type!=='coin'&&o.z<d+1&&o.l===l)});throw Error('crash')}
 if(run%5===0)console.log('Passed',run,'automated 5km runs')
}
