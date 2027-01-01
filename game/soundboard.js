const quips=[["try", "Hum koshish to poori karein ge", "ہم کوشش تو پوری کریں گے۔"], ["changes", "Aagay bhi changes hon ge", "چینجز ہوں گے، آگے بھی ہوں گے۔"], ["time", "Bara mushkil time tha", "وہ بڑا ہی مشکل ٹائم تھا۔"], ["sabotage", "Khud hi sabotage kar diya", "انہوں نے خود ہی سبوتاژ کر دیا۔"], ["trouble", "Ab inko mushkil par gayi", "اب ان کو مشکل پڑ گئی ہے۔"], ["damage", "Damage ho gaya", "لیکن بدقسمتی سے وہ ڈیمیج ہو گیا۔"], ["leave", "Aaye aur gaye", "آئے اور گئے، ہم نے نکال دیے۔"], ["crush", "Crush nahin kar saka", "تو وہ ان کو کرش نہیں کر سکا۔"], ["pressure", "Rupay pe pressure", "تو ہونا کیا تھا؟ ڈائریکٹ پریشر پڑنا تھا روپے پہ۔"], ["fees", "School ki fees do", "کبھی کوئی آ رہا ہے جی بچوں کی سکول کی فیس دو۔"], ["bill", "Us ka bill do", "اچھا جی، کھانے کا وہ آپ نے سودا لیا، وہ اس کا بل دو۔"], ["pay", "Pooray paisay nahin de saktay thay", "وہ ہم پورے پیسے نہیں دے سکتے تھے۔"], ["believe", "Main nahin maanne laga", "کسی صورت میں نہیں ماننے لگا۔"], ["fear", "Bachein ge ya nahin?", "خوف تھا کہ ہم بچیں گے یا نہیں۔ ایک آدمی کھڑا ہو گیا۔"], ["catch", "Do minute mein pakri jaati hain", "دو منٹ میں چیزیں پکڑی جاتی ہیں۔"], ["years", "Teen saal mein sab kuch", "تین سال میں ہم سب کچھ مکمل کرنا ہے۔"], ["thirty", "Tees chaalees saal", "یہ تیس چالیس سال سے چل رہا ہے۔"], ["prep", "Baees saal ki tayyari", "کہنے کا مقصد یہ ہے کہ یہ بائیس سال نے مجھے پریپیئر کیا یہ دو سالوں کے لیے۔"], ["talk", "Baat cheet chal rahi hai", "دیکھیں بات چیت چل رہی ہے۔"], ["three", "Teen cheezein dekhta hoon", "دیکھیں، میں تین چیزیں دیکھتا ہوں۔"], ["target", "Ab main kya bataun?", "اب میں کیا بتاؤں؟ تو ایک ٹارگٹ بنا ہوا ہے۔"], ["happened", "Khair woh ho gaya", "تو خیر وہ ہو گیا۔"], ["trap", "Hum is trap mein phansay hain", "جب تک جنریشن کی قیمت نیچے نہیں آتی، ہم اس ٹریپ میں پھنسے ہوئے ہیں۔"], ["problem", "Doosra masla kya hai?", "دوسرا پرابلم کیا ہوتا ہے؟ کہ ملک میں کوئی انویسٹ نہیں کرتا۔"]],stings=[["horn", "Thar traffic horn", "Streets"], ["truck", "Truck air horn", "Streets"], ["car", "Short car horn", "Streets"], ["scooter", "Rickshaw start", "Streets"], ["bike", "Motorbike rev", "Streets"], ["cycle", "Cycle bell", "Streets"], ["brake", "Screeching brakes", "Streets"], ["bazaar", "Thar street", "Streets"], ["whistle", "Traffic warden", "Streets"], ["whistle2", "Referee whistle", "Streets"], ["train", "Railway horn", "Streets"], ["steam", "Steam rush", "Streets"], ["express", "Steam whistle", "Streets"], ["pass", "Train rushing past", "Streets"], ["crossing", "Rail crossing", "Streets"], ["pop", "Board pop", "Board & runs"], ["land", "Wheels down", "Board & runs"], ["wheels", "Skateboard roll", "Board & runs"], ["ollie", "Ollie", "Board & runs"], ["shove", "Shove-it", "Board & runs"], ["concrete", "Concrete roll", "Board & runs"], ["grind", "Curb grind", "Board & runs"], ["rail", "Rail scrape", "Board & runs"], ["whoosh", "Fast swipe", "Board & runs"], ["stick", "Bamboo swish", "Board & runs"], ["feet", "Sprint", "Board & runs"], ["wood", "Wood landing", "Board & runs"], ["drop", "Street landing", "Board & runs"], ["rally", "Stadium cheer", "Crowd"], ["laugh", "Audience laughter", "Crowd"], ["giggle", "Giggles", "Crowd"], ["cackle", "Big laugh", "Crowd"], ["boo", "Crowd boos", "Crowd"], ["claps", "Taaliyan", "Crowd"], ["woo", "Woohoo", "Crowd"], ["shock", "Crowd gasp", "Crowd"], ["clap", "Solo applause", "Crowd"], ["cheer", "Fans cheer", "Crowd"], ["gasp", "Shocked fan", "Crowd"], ["goat", "Bakra protest", "Animals"], ["rooster", "Kukroo koo", "Animals"], ["donkey", "Gadha", "Animals"], ["dog", "Bark", "Animals"], ["crow", "Crow calls", "Animals"], ["hen", "Murghi", "Animals"], ["coin", "Coin drop", "Loot & impacts"], ["spin", "Spinning coin", "Loot & impacts"], ["pocket", "Loose change", "Loot & impacts"], ["bag", "Coin pouch", "Loot & impacts"], ["chai", "Chai cup clink", "Loot & impacts"], ["spoon", "Chai spoon", "Loot & impacts"], ["tea", "Stirring tea", "Loot & impacts"], ["tabla", "Tabla strike", "Loot & impacts"], ["bat", "Cricket bat", "Loot & impacts"], ["smash", "Glass smash", "Loot & impacts"], ["crate", "Crate breaks", "Loot & impacts"], ["pipe", "Pipe clang", "Loot & impacts"], ["splash", "Water splash", "Loot & impacts"]]
// A single voice channel keeps whole excerpts intact across overlapping game events.
const library={}, liveSounds=new Set(), pads={}, lastFx={}, decks={}
let voiceOn=true,playingLine=null,nextSpeech=0,preview=null,rolling=null,runNumber=0,nearPass=0
let announced=false, pendingVoice=null,loadingVoice=false,serialVoice=0,fxSerial=0,previewSeq=0,lastClip=''
const cues={
 start:['try','years','three','thirty','prep'],
 board:['changes','try','target'],
 flip:['crush','time','happened','changes'],
 magnet:['fees','pressure','bill','pay'],
 roof:['trouble','three','catch','target'],
 train:['fear','trap','problem','time'],
 fly:['crush','changes','try','believe'],
 save:['damage','sabotage','happened','trouble'],
 milestone:['talk','thirty','prep','years'],
 end:['catch','leave','damage','believe','sabotage','time']
}
const fxGroups={
 start:['whistle','bazaar','whistle2','crow','rooster','feet'],
 jump:['whoosh','stick','tabla','feet'],slide:['brake','stick','whoosh','splash'],
 mount:['ollie','land','shove'],pop:['pop','shove','ollie'],landing:['land','wood','drop'],
 carve:['grind','rail','concrete'],roof:['wood','clap','tabla','bat','drop'],
 car:['scooter','bike','car','cycle'],truck:['horn','truck','car','scooter'],
 warn:['train','express','crossing'],pass:['pass','train','steam','crossing'],
 magnet:['bag','chai','spoon','spin','tea'],fly:['rally','cheer','woo','claps'],
 coin:['coin','coin','pocket','coin','coin','chai'],streak:['bag','spin','pocket','cycle','bat'],
 saved:['goat','donkey','hen','dog','gasp','shock'],break:['pop','crate','pipe','smash'],
 end:['brake','crate','pipe','drop','splash'],reaction:['laugh','giggle','boo','cackle','gasp','shock'],
 milestone:['woo','claps','cheer','clap','rally']
}
// Rotate speakers independently of the number of clips a speaker has.
let packMode='mix',mixTurn=0
const captioned=new Map(memes.map(([id,label,speaker])=>[id,{label,speaker}]))
const linesById=new Map([...quips,...voices].map(q=>[q[0],q[2]]))
const opening=['asif','istifa','partner','pichhe','driver','chaipilo']
const sets={
 zardari:['who','tomorrow','asif'],
 nawaz:['kaha','saboot','bigaar','istifa'],
 bilawal:['jeet','partner'],
 meme:memes.filter(q=>q[2]==='Memes').map(q=>q[0]),
 voices:voices.map(q=>q[0]).filter(id=>id!=='pakri')
}
const rotations={
 mix:['zardari','meme','voices','nawaz','meme','bilawal','meme','imran','voices','meme'],
 fun:['meme'],
 politics:['zardari','nawaz','bilawal','imran']
}
const preferred={fly:'pilots',board:'driver',magnet:'chaipilo',save:'baskaro',end:'baskaro',train:'pichhe',roof:'babystop',milestone:'zindabad'}
function chooseReaction(event){
 let turn=mixTurn++
 if(packMode==='mix'){
  if(turn<opening.length)return opening[turn]
  turn-=opening.length
 }
 const cycle=rotations[packMode],group=cycle[turn%cycle.length]
 const pool=group==='imran'?cues[event]:sets[group]
 const key=group==='imran'?'imran'+event:group
 if(group==='voices'&&event==='end'&&hero.i%2===1&&Math.random()<.26)return 'pakri'
 const want=preferred[event],bag=decks[key]?.bag
 if(group==='meme'&&want&&bag?.includes(want)&&previousLine!==want){
  bag.splice(bag.indexOf(want),1);bag.push(want)
 }
 let id=nextIn(key,pool)
 if(id===previousLine&&pool.length>1)id=nextIn(key,pool)
 return id
}
function nextIn(group,list) {
 let state=decks[group]||(decks[group]={bag:[],prev:null})
 if(!state.bag.length){
  const bag=state.bag=list.slice()
  for(let i=bag.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
  if(bag.length>1&&bag[bag.length-1]===state.prev)bag.reverse()
 }
 return state.prev=state.bag.pop()
}
function sampleAudio(id) {
 if(library[id])return library[id]
 return library[id]=fetch('sounds/'+id+'.mp3').then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data)).then(buf=>library[id]=buf).catch(()=>library[id]=null)
}
function audioReady(){
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 if(!ctx&&AudioEngine){
  try{ctx=new AudioEngine()}catch{return}
 }
 if(!ctx)return
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
 if(!announced){
  announced=true
  // Decode a small working set. Load every other clip only when it is used.
  const queue=['asif','istifa','partner','pichhe','coin','wheels','pop','land','bag','chai','whoosh','whistle','arz','train','goat']
  const preload=async()=>{while(queue.length)await sampleAudio(queue.shift())}
  for(let k=0;k<2;k++)preload()
 }
}
function playFx(id,volume=.42,settings={}){
 if(!ctx||(muted&&!settings.demo))return
 let buf=sampleAudio(id)
 if(buf?.then){
  const token=fxSerial,until=ctx.currentTime+.7
  buf.then(v=>{if(v&&token===fxSerial&&ctx.currentTime<until)playFx(id,volume,settings)})
  return
 }
 if(!buf)return
 if(liveSounds.size>=8&&!settings.demo&&!settings.speech&&!settings.loop)return
 if(!settings.demo&&!settings.speech&&ctx.currentTime-(lastFx[id]??-9)<.125)return
 lastFx[id]=ctx.currentTime
 const source=ctx.createBufferSource(),gain=ctx.createGain()
 source.buffer=buf;gain.gain.value=volume;source.connect(gain).connect(ctx.destination)
 source.loop=!!settings.loop
 source.playbackRate.value=settings.speed||1
 const ticket={source,gain,stop(){source.stop()}}
 liveSounds.add(ticket)
 source.onended=()=>{liveSounds.delete(ticket);settings.done?.(ticket)}
 source.start()
 return ticket
}
const levels={brake:.58,whistle:.56,whistle2:.65,express:.57,truck:.62,horn:.68,train:.79,pipe:.56,smash:.61,pocket:.71,hen:.72,crossing:.52}
function effect(event,level=.36){
 if(!ctx||muted)return
 const id=nextIn('fx'+event,fxGroups[event])
 playFx(id,level*(levels[id]||1)*(playingLine?.24:1))
}
function pickupSound(){
 if(!ctx||muted)return
 if(n%20===0){effect('streak',.38);return}
 if(ctx.currentTime-(lastFx.coins??-1)<.118)return
 lastFx.coins=ctx.currentTime
 effect('coin',.21)
}
function ambience(){
 music.volume=playingLine?.035:.34
 if(mode!=='run'||muted||!board||fly()||skateState.wasUp){
  if(rolling){rolling.stop();rolling=null}return
 }
 if(!rolling&&library.wheels?.duration)rolling=playFx('wheels',.1,{loop:true})
 if(rolling)rolling.gain.gain.value=playingLine?.03:.1
 if(rolling)rolling.source.playbackRate.value=.9+Math.min(1,d/900)*.36+Math.abs(turn)*.08
}
function silence(keepSpeech=false){
 fxSerial++
 for(const ticket of liveSounds)if(!keepSpeech||ticket!==playingLine)ticket.stop()
 rolling=null;preview=null;previewSeq++
 pendingVoice=null;loadingVoice=false;serialVoice++
 if(!keepSpeech||!playingLine){
  playingLine=null;$('caption').hidden=true;music.volume=.34
 }else $('caption').className='finish'
 for(const pad of Object.values(pads))pad.classList.remove('playing')
}
let previousLine=''
function quip(event) {
 if(muted||!voiceOn||!ctx||mode==='paused'||$('sounds').open)return
 if(playingLine||loadingVoice){
  if(event==='end'||(pendingVoice!=='end'&&['save','board','fly'].includes(event)))pendingVoice=event
  return
 }
 if(ctx.currentTime<nextSpeech&&event!=='end')return
 const id=chooseReaction(event),spoken=captioned.get(id)
 const token=++serialVoice
 loadingVoice=true
 const begin=buf=>{
  if(token!==serialVoice)return
  loadingVoice=false
  if(!buf||muted||!voiceOn||mode==='paused'||(mode==='over')!==(event==='end')||$('sounds').open)return
  previousLine=id
  playingLine=playFx(id,spoken?1.04:.92,{speech:true,done:ticket=>{
   if(playingLine!==ticket)return
   playingLine=null;$('caption').hidden=true;music.volume=.34
   const queued=pendingVoice;pendingVoice=null
   if(queued){
    const now=serialVoice
    nextSpeech=ctx.currentTime+.19
    setTimeout(()=>{if(now===serialVoice){nextSpeech=0;quip(queued)}},240)
   }else{
    nextSpeech=ctx.currentTime+1.05
    if(event==='end'&&mode==='over')effect('reaction',.37)
   }
  }})
  if(!playingLine)return
  music.volume=.035
  const cap=$('caption')
  cap.className=(event==='end'?'finish ':'')+(spoken?'meme':'')
  cap.dir=spoken?'ltr':'rtl';cap.lang=spoken?'en':'ur'
  cap.textContent=spoken?((spoken.speaker==='Memes'?'':spoken.speaker+' · ')+spoken.label):linesById.get(id)
  cap.hidden=ctx.state!=='running'
 }
 Promise.resolve(sampleAudio(id)).then(async buf=>{
  if(token!==serialVoice)return
  if(ctx.state!=='running'){
   try{await ctx.resume()}catch{buf=null}
  }
  begin(buf)
 })
}
function installPads(){
 try{voiceOn=localStorage.dashRealTalk!=='off'}catch{}
 try{const pref=localStorage.dashMix13;if(['fun','politics'].includes(pref))packMode=pref}catch{}
 $('packMode').value=packMode
 $('packMode').onchange=e=>{
  packMode=e.target.value;mixTurn=0
  try{localStorage.dashMix13=packMode}catch{}
 }
 $('talk').checked=voiceOn
 $('talk').onchange=()=>{
  voiceOn=$('talk').checked
  try{localStorage.dashRealTalk=voiceOn?'on':'off'}catch{}
 }
 const entries=[...memes.map(([id,label,speaker])=>({id,label,speaker,cat:speaker==='Memes'?'Memes':'Politicians'})),
  ...voices.map(([id,label,ur])=>({id,label,ur,cat:'Voices'})),
  ...quips.map(([id,label,ur])=>({id,label,ur,cat:'Imran Khan'})),
  ...stings.map(([id,label,cat])=>({id,label,cat}))]
 const categories=[...new Set(entries.map(e=>e.cat))]
 let active='Politicians',visible=[]
 function show(cat){
  if(preview||!$('stopClip').disabled){resetDemo();$('line').textContent='Tap a clip to listen'}
  active=cat;visible=entries.filter(e=>e.cat===cat)
  for(const b of $('sections').children)b.setAttribute('aria-pressed',String(b.dataset.cat===cat))
  for(const entry of entries)pads[entry.id].hidden=entry.cat!==cat
  $('sectionTitle').textContent=(cat==='Memes'?'Spoken memes':cat==='Voices'?'More voices':cat==='Politicians'?'Zardari · Nawaz · Bilawal':cat)+' · '+visible.length
  $('credits').open=false;$('clipScroll').scrollTop=0
 }
 for(const cat of categories){
  const b=document.createElement('button');b.dataset.cat=cat;b.textContent=cat
  b.onclick=()=>show(cat);$('sections').append(b)
 }
 function resetDemo(){silence();$('stopClip').disabled=true}
 async function audition(entry){
  const {id,label,ur}=entry
  audioReady();resetDemo()
  const seq=previewSeq
  $('line').textContent=ur||label
  $('line').lang=ur?'ur':'en';pads[id].classList.add('playing');$('stopClip').disabled=false
  let buf=ctx&&await sampleAudio(id)
  if(seq!==previewSeq)return
  if(!buf||ctx.state!=='running'){$('line').textContent='Audio unavailable';resetDemo();return}
  lastClip=id
  preview=playFx(id,entry.speaker?1.04:ur?.92:.55*(levels[id]||1),{demo:true,done:ticket=>{
   if(preview===ticket){preview=null;pads[id].classList.remove('playing');$('stopClip').disabled=true}
  }})
 }
 for(const entry of entries){
  const pad=document.createElement('button');pad.className='pad';pad.textContent=entry.label
  if(entry.cat==='Politicians'){pad.dataset.speaker=entry.speaker;pad.setAttribute('aria-label',entry.speaker+' · '+entry.label)}
  pads[entry.id]=pad;$('clipGrid').append(pad)
  pad.onclick=()=>audition(entry)
 }
 $('shuffle').onclick=()=>{
  let entry=nextIn('demo'+active,visible)
  if(entry.id===lastClip)entry=nextIn('demo'+active,visible)
  audition(entry)
 }
 $('stopClip').onclick=resetDemo
 $('soundsBtn').onclick=()=>{
  if(mode==='run')$('pause').click()
  resetDemo();audioReady();$('line').textContent='Tap a clip to listen';$('line').lang='en'
  if($('sounds').showModal)$('sounds').showModal();else $('sounds').setAttribute('open','')
  show(active)
 }
 $('closeSounds').onclick=()=>{if($('sounds').close)$('sounds').close();else{$('sounds').removeAttribute('open');resetDemo()}}
 $('sounds').onclose=()=>resetDemo()
 show(active)
}
