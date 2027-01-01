let shelf=0,inspected=0
function drawShowcase(canvas,k,e,detail){
 const prev=g
 g=canvas.getContext('2d')
 g.clearRect(0,0,canvas.width,canvas.height)
 g.save()
 g.translate(canvas.width/2,canvas.height/2)
 if(!k){
  let size=detail?Math.min(canvas.width/1.45,canvas.height/2.76):Math.min(canvas.width/1.5,canvas.height/1.91)
  g.scale(size,size)
  g.translate(0,detail?1.24:1.61)
  oval(0,.016,.59,.09,'#04141570')
  person(0,0,1,false,e,true)
 }else{
  g.scale(canvas.width/470,canvas.width/470)
  g.rotate(detail?-.60:-.30)
  g.scale(1,.88)
  g.fillStyle='#0e1828'
  const profile=outline(e),shape=new Path2D()
  for(let u of [1,-1])for(let [x,w] of (u===1?profile:profile.slice().reverse()))shape.lineTo(x*224,u*w*212)
  shape.closePath()
  g.save();g.translate(0,10);g.shadowColor='#09141191';g.shadowBlur=16;g.shadowOffsetY=10;g.fill(shape);g.restore()
  for(let x of [-108,108])for(let u of [-1,1]){
   round(x-19,u*54-8,38,30,9,'#0f1724');round(x-15,u*54-8,30,28,8,e.a)
   rect(x-12,u*54+8,24,4,e.b)
  }
  for(let j=9;j>=0;j-=3){g.save();g.translate(0,j);g.strokeStyle=j===9?'#14202a':j===6?e.c:e.a;g.lineWidth=5;g.stroke(shape);g.restore()}
  g.clip(shape);g.drawImage(deckPrint(e).sheet,-193,-60)
  let sh=g.createLinearGradient(-12,-61,12,55)
  sh.addColorStop(0,'#ffffff62');sh.addColorStop(.29,'#ffffff0d');sh.addColorStop(.72,'#00000000');sh.addColorStop(1,'#12142884')
  rect(-201,-62,402,124,sh)
 }
 g.restore();g=prev
}
const shelfCards=[[],[]]
function makeCard(kind,e){
 const button=document.createElement('button')
 button.className='card';button.dataset.item=e.i
 const image=document.createElement('canvas')
 image.width=kind?360:224;image.height=kind?215:180
 image.setAttribute('aria-hidden','true')
 const name=document.createElement('b'),state=document.createElement('span')
 name.textContent=e.name
 button.style.setProperty('--tint',kind?e.c:e.coat)
 button.append(image,name,state)
 drawShowcase(image,kind,e,false)
 button.onclick=()=>{inspected=e.i;refreshStore()}
 return {button,state}
}
function refreshStore(){
 const set=collections[shelf],current=set[inspected],owned=account.owned[shelf],equipped=account.using[shelf]===inspected
 $('wardrobe').classList.toggle('decks',!!shelf)
 $('previewName').textContent=current.name
 $('previewRole').textContent=current.title
 $('count').textContent=owned.length+' / '+set.length+' owned'
 $('balance').textContent=account.coins.toLocaleString('en')
 $('heroTab').setAttribute('aria-pressed',String(!shelf))
 $('deckTab').setAttribute('aria-pressed',String(!!shelf))
 $('showcase').style.setProperty('--tint',shelf?current.c:current.coat)
 drawShowcase($('heroView'),shelf,current,true)
 const need=owned.includes(current.i)?0:Math.max(current.cost-account.coins,0)
 $('purchase').disabled=equipped||need>0
 $('purchase').textContent=equipped?'✓ Equipped':owned.includes(inspected)?'Equip':need?'● '+current.cost+' coins':'Unlock & equip · '+current.cost
 $('storeHint').textContent=!savedHere?'Progress lasts for this session.':need?'Collect '+need+' more coins':shelf?'Press B or tap Skateboard in a run.':'Collect coins to unlock more gear.'
 for(let e of set){
  const {button,state}=shelfCards[shelf][e.i]
  const using=account.using[shelf]===e.i
  button.setAttribute('aria-pressed',String(inspected===e.i))
  state.className=using?'using':owned.includes(e.i)?'owned':'price'
  state.textContent=using?'✓ Equipped':owned.includes(e.i)?'Owned':'● '+e.cost
  button.setAttribute('aria-label',e.name+', '+state.textContent.replace('● ','')+(state.className==='price'?' coins':''))
 }
}
function openShelf(k){
 shelf=k;inspected=account.using[k]
 if(!shelfCards[k].length)shelfCards[k]=collections[k].map(e=>makeCard(k,e))
 $('rack').replaceChildren(...shelfCards[k].map(e=>e.button))
 refreshStore()
 const box=$('rack'),card=shelfCards[k][inspected].button
 box.scrollTop=Math.max(0,card.offsetTop-8)
}
function buyGear(){
 let e=collections[shelf][inspected],owned=account.owned[shelf]
 if(!owned.includes(inspected)){
  if(account.coins<e.cost)return
  account.coins-=e.cost;owned.push(inspected)
 }
 account.using[shelf]=inspected
 hero=runners[account.using[0]];chosen=boards[account.using[1]]
 $('label').textContent=hero.name
 saveAccount();refreshStore();if(!muted){audioReady();playFx('bag',.38)}
}
function setupStore(){
 $('label').textContent=hero.name
 $('storeBtn').onclick=()=>{
  if(mode==='run')$('pause').click()
  silence();saveAccount()
  if($('wardrobe').showModal)$('wardrobe').showModal()
  else $('wardrobe').setAttribute('open','')
  openShelf(shelf)
 }
 $('heroTab').onclick=()=>openShelf(0);$('deckTab').onclick=()=>openShelf(1)
 $('purchase').onclick=buyGear
 $('leaveShop').onclick=()=>{
  if($('wardrobe').close)$('wardrobe').close();else $('wardrobe').removeAttribute('open')
 }
 $('wardrobe').onclose=()=>{lastDraw='';$('storeBtn').blur()}
}
